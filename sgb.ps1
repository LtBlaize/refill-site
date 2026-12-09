<#
  sgb.ps1 - edit and test helper for the SAMGYUPBOB visual-only redesign.
  Keep this file, ROADMAP.md and content-lock.txt in the ROOT of the website repo.
  Run:  Set-ExecutionPolicy -Scope Process Bypass   (once per PowerShell window)
#>
param(
  [Parameter(Position = 0)][string]$Command = 'help',
  [Parameter(Position = 1, ValueFromRemainingArguments = $true)][string[]]$Rest
)

$ErrorActionPreference = 'Stop'

# ---------------- CONFIG (edit if needed) ----------------
$Cfg = @{
  Root       = $PSScriptRoot
  BaseBranch = 'main'
  WorkBranch = 'redesign/visual-only'
  DevUrl     = 'http://localhost:3000'
  LiveUrl    = 'https://samgyupbob.fluxpoint-os.com'
  Pm         = 'npm'
}

# Backend / functionality / deploy files. Any change = FAIL, no override.
$Protected = @(
  '^supabase/', '(^|/)\.env', '(^|/)migrations?/', '(^|/)functions/',
  '^app/api/', '^pages/api/', '^src/app/api/', '^src/pages/api/',
  '^middleware\.(ts|js)$', '^src/middleware\.(ts|js)$',
  '^lib/supabase\.ts$', '^lib/refill\.ts$', '^lib/promos\.ts$', '^lib/reservation\.ts$',
  '^app/\(refill\)/', '^scripts/',
  '^vercel\.json$', '^netlify\.toml$', '^Dockerfile', '^\.github/workflows/',
  '^next\.config\.(js|mjs|ts)$'
)

# Files that hold website WORDING / business data. Change = FAIL unless you pass -allowcontent.
$ContentSources = @('^lib/site-data\.ts$', '^lib/tier-data\.ts$', '^lib/contact\.ts$')

# Changes here are allowed but reported as a warning.
$Watch = @('^package\.json$', '^package-lock\.json$', '^tsconfig\.json$', '^postcss\.config\.mjs$')

$Peso = [char]0x20B1
$MustHave = @("${Peso}199", "${Peso}299", "${Peso}379", "${Peso}499")

Set-Location $Cfg.Root

function Info($m) { Write-Host "[sgb] $m" -ForegroundColor Cyan }
function Ok($m)   { Write-Host "[ ok] $m" -ForegroundColor Green }
function Bad($m)  { Write-Host "[bad] $m" -ForegroundColor Red }
function Warn($m) { Write-Host "[warn] $m" -ForegroundColor Yellow }

function Run($exe, [string[]]$a) {
  Info "$exe $($a -join ' ')"
  & $exe @a
  if ($LASTEXITCODE -ne 0) { throw "$exe exited with code $LASTEXITCODE" }
}

function Has-Script($name) {
  $pj = Join-Path $Cfg.Root 'package.json'
  if (-not (Test-Path -LiteralPath $pj)) { return $false }
  $j = Get-Content -LiteralPath $pj -Raw -Encoding UTF8 | ConvertFrom-Json
  return ($null -ne $j.scripts) -and ($null -ne $j.scripts.PSObject.Properties[$name])
}

function Test-DevUp {
  try {
    $port = ([uri]$Cfg.DevUrl).Port
    $c = New-Object System.Net.Sockets.TcpClient
    $iar = $c.BeginConnect('localhost', $port, $null, $null)
    $ok = $iar.AsyncWaitHandle.WaitOne(800)
    if ($ok) { $c.EndConnect($iar) }
    $c.Close()
    return $ok
  } catch { return $false }
}

function Ensure-Exclude {
  $ex = Join-Path $Cfg.Root '.git\info\exclude'
  if (-not (Test-Path -LiteralPath $ex)) { return }
  $cur = @(Get-Content -LiteralPath $ex)
  foreach ($l in @('.sgb-backup/', 'INVENTORY.txt', 'PACK*.txt')) {
    if ($cur -notcontains $l) { Add-Content -LiteralPath $ex $l }
  }
}

# ---------------- content check ----------------
function Get-PageText($url) {
  $r = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 30
  $html = [System.Text.Encoding]::UTF8.GetString($r.RawContentStream.ToArray())
  $html = [regex]::Replace($html, '<!--.*?-->', '', 'Singleline')
  $html = [regex]::Replace($html, '<(script|style)[^>]*>.*?</\1>', ' ', 'Singleline,IgnoreCase')
  $html = [regex]::Replace($html, '<[^>]+>', ' ')
  $html = [System.Net.WebUtility]::HtmlDecode($html)
  return ([regex]::Replace($html, '\s+', ' '))
}

function Test-Content($url) {
  $lock = Join-Path $Cfg.Root 'content-lock.txt'
  if (-not (Test-Path -LiteralPath $lock)) { throw 'content-lock.txt not found' }
  Info "Fetching $url"
  try { $text = Get-PageText $url }
  catch {
    if ($url -eq $Cfg.DevUrl) {
      throw "Could not reach $url. Start the dev server in its own window first:  .\sgb.ps1 devwin"
    }
    throw
  }
  $items = @(Get-Content -LiteralPath $lock -Encoding UTF8 | Where-Object { $_.Trim() -and -not $_.StartsWith('#') }) + $MustHave
  $missing = @()
  foreach ($i in $items) {
    $needle = [regex]::Replace($i.Trim(), '\s+', ' ')
    if ($text.IndexOf($needle, [StringComparison]::OrdinalIgnoreCase) -lt 0) { $missing += $needle }
  }
  if ($missing.Count) {
    Bad "$($missing.Count) locked string(s) missing:"
    $missing | ForEach-Object { Write-Host "   - $_" -ForegroundColor Yellow }
    throw 'Content check failed'
  }
  Ok "All $($items.Count) locked strings present at $url"
}

# ---------------- guard ----------------
function Get-PathIssues($paths) {
  $r = @{ Protected = @(); Content = @(); Watch = @() }
  foreach ($f in $paths) {
    $n = ($f -replace '\\', '/') -replace '^\./', ''
    $hit = $false
    foreach ($p in $Protected) { if ($n -match $p) { $r.Protected += $n; $hit = $true; break } }
    if ($hit) { continue }
    foreach ($p in $ContentSources) { if ($n -match $p) { $r.Content += $n; $hit = $true; break } }
    if ($hit) { continue }
    foreach ($p in $Watch) { if ($n -match $p) { $r.Watch += $n; break } }
  }
  return $r
}

function Get-ChangedFiles {
  $changed = @()
  $baseExists = git rev-parse --verify --quiet $Cfg.BaseBranch
  if ($baseExists) { $changed += @(git diff --name-only "$($Cfg.BaseBranch)...HEAD") }
  $changed += @(git diff --name-only) + @(git diff --name-only --cached) + @(git ls-files --others --exclude-standard)
  $helpers = '^(sgb\.ps1|ROADMAP\.md|content-lock\.txt|INVENTORY\.txt|PACK[^/]*\.txt|\.sgb-backup/)'
  return @($changed | Where-Object { $_ -and ($_ -notmatch $helpers) } | Sort-Object -Unique)
}

function Test-Guard {
  $changed = Get-ChangedFiles
  $i = Get-PathIssues $changed
  if ($i.Protected.Count) {
    Bad 'PROTECTED files changed (backend / functionality / deploy):'
    $i.Protected | ForEach-Object { Write-Host "   - $_" -ForegroundColor Yellow }
    throw 'Backend safety guard failed'
  }
  if ($i.Content.Count -and ($Rest -notcontains '-allowcontent')) {
    Bad 'Wording/data source files changed (re-run with -allowcontent only if wording is provably identical):'
    $i.Content | ForEach-Object { Write-Host "   - $_" -ForegroundColor Yellow }
    throw 'Content safety guard failed'
  }
  if ($i.Watch.Count) { Warn ("Review these config files: " + ($i.Watch -join ', ')) }
  Ok "Guard passed ($($changed.Count) changed file(s), none protected)"
}

# ---------------- lint / build ----------------
function Invoke-Lint {
  if (Has-Script 'lint') { Run $Cfg.Pm @('run', 'lint') }
  else { Warn "No 'lint' script in package.json - skipping lint (not a failure)" }
  if (Test-Path -LiteralPath (Join-Path $Cfg.Root 'tsconfig.json')) { Run 'npx' @('tsc', '--noEmit') }
  else { Warn 'No tsconfig.json - skipping type check' }
}

function Invoke-Build {
  if ((Test-DevUp) -and ($Rest -notcontains '-force')) {
    Warn "Dev server is running on $($Cfg.DevUrl). Building now can corrupt its .next cache, so build was SKIPPED."
    Warn 'Stop the dev server (Ctrl+C in its window) and run .\sgb.ps1 build, or add -force.'
    return
  }
  Run $Cfg.Pm @('run', 'build')
}

# ---------------- roadmap ----------------
function Set-RoadmapItem($text, $mode) {
  if (-not $text) { throw 'Give part of the item text, e.g. .\sgb.ps1 done "Create branch"' }
  $path = Join-Path $Cfg.Root 'ROADMAP.md'
  $lines = @(Get-Content -LiteralPath $path -Encoding UTF8)
  $from = if ($mode -eq 'undo') { '^- \[x\] ' } else { '^- \[[ ~]\] ' }
  $hits = @()
  for ($i = 0; $i -lt $lines.Count; $i++) {
    if ($lines[$i] -match $from -and $lines[$i].IndexOf($text, [StringComparison]::OrdinalIgnoreCase) -ge 0) { $hits += $i }
  }
  if ($hits.Count -eq 0) { throw "No matching roadmap item for '$text'" }
  if ($hits.Count -gt 1) {
    Bad "'$text' matches $($hits.Count) items - be more specific:"
    $hits | ForEach-Object { Write-Host "   $($lines[$_])" -ForegroundColor Yellow }
    throw 'Ambiguous match, nothing changed'
  }
  $idx = $hits[0]
  $label = $lines[$idx] -replace '^- \[.\] ', ''
  $date = Get-Date -Format 'yyyy-MM-dd'
  switch ($mode) {
    'done' { $lines[$idx] = "- [x] $label"; $lines += "| $date | $label | done |" }
    'wip'  { $lines[$idx] = "- [~] $label" }
    'undo' {
      $lines[$idx] = "- [ ] $label"
      $lines = @($lines | Where-Object { -not ($_ -match '^\|' -and $_.Contains($label) -and $_.Contains('| done |')) })
    }
  }
  $lines = @($lines | ForEach-Object { if ($_ -match '^Last updated:') { "Last updated: $date" } else { $_ } })
  Set-Content -LiteralPath $path $lines -Encoding UTF8
  Ok "$mode : $label"
}

function Show-Status {
  $path = Join-Path $Cfg.Root 'ROADMAP.md'
  if (Test-Path -LiteralPath $path) {
    $all = Get-Content -LiteralPath $path -Encoding UTF8
    $done = @($all | Where-Object { $_ -match '^- \[x\]' }).Count
    $wip = @($all | Where-Object { $_ -match '^- \[~\]' }).Count
    $total = @($all | Where-Object { $_ -match '^- \[[ x~!]\]' }).Count
    Info "Roadmap: $done done, $wip in progress, $total total"
  }
  git status -sb
}

# ---------------- pack / apply / revert ----------------
function New-Pack {
  $names = @($Rest | Where-Object { $_ -notlike '-*' })
  if (-not $names.Count) { throw 'Usage: .\sgb.ps1 pack "components/site/Hero.tsx" "app/(site)/site.css" ...' }
  $binary = '\.(png|jpe?g|gif|webp|ico|woff2?|ttf|zip)$'
  $sb = New-Object System.Text.StringBuilder
  $count = 0
  foreach ($n in $names) {
    $norm = ($n -replace '\\', '/') -replace '^\./', ''
    if ($norm -match '(^|/)\.env') { Bad "Refusing to pack $norm (secrets)"; continue }
    if ($norm -match $binary) { Warn "Skipping binary file $norm"; continue }
    $full = Join-Path $Cfg.Root $norm
    if (-not (Test-Path -LiteralPath $full -PathType Leaf)) { Bad "Not found: $norm"; continue }
    $text = [System.IO.File]::ReadAllText($full)
    [void]$sb.AppendLine("=== FILE: $norm ===")
    [void]$sb.AppendLine($text)
    [void]$sb.AppendLine('=== END FILE ===')
    [void]$sb.AppendLine('')
    $count++
  }
  $out = Join-Path $Cfg.Root 'PACK.txt'
  [System.IO.File]::WriteAllText($out, $sb.ToString(), (New-Object System.Text.UTF8Encoding $false))
  Ensure-Exclude
  Ok "Packed $count file(s) into $out - attach PACK.txt in chat."
}

function Get-ZipPlan($zipFull) {
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  $rootFull = [System.IO.Path]::GetFullPath($Cfg.Root).TrimEnd('\') + '\'
  $plan = @()
  $arc = [System.IO.Compression.ZipFile]::OpenRead($zipFull)
  try {
    foreach ($e in $arc.Entries) {
      if (-not $e.Name) { continue }
      $rel = ($e.FullName -replace '\\', '/') -replace '^\./', ''
      $dest = [System.IO.Path]::GetFullPath((Join-Path $Cfg.Root $rel))
      if (-not $dest.StartsWith($rootFull, [StringComparison]::OrdinalIgnoreCase)) { throw "Unsafe path in zip: $($e.FullName)" }
      $plan += [pscustomobject]@{ Rel = $rel; Dest = $dest }
    }
  } finally { $arc.Dispose() }
  return $plan
}

function Invoke-Apply {
  $zip = @($Rest | Where-Object { $_ -notlike '-*' }) | Select-Object -First 1
  if (-not $zip -or -not (Test-Path -LiteralPath $zip)) { throw 'Usage: .\sgb.ps1 apply .\phase1.zip' }
  $zipFull = (Resolve-Path -LiteralPath $zip).Path
  $plan = @(Get-ZipPlan $zipFull)
  if (-not $plan.Count) { throw 'Zip contains no files' }

  $i = Get-PathIssues ($plan | ForEach-Object { $_.Rel })
  if ($i.Protected.Count) {
    Bad 'Zip touches PROTECTED files - nothing was applied:'
    $i.Protected | ForEach-Object { Write-Host "   - $_" -ForegroundColor Yellow }
    throw 'Apply refused'
  }
  if ($i.Content.Count -and ($Rest -notcontains '-allowcontent')) {
    Bad 'Zip touches wording/data files - nothing was applied (add -allowcontent only if wording is identical):'
    $i.Content | ForEach-Object { Write-Host "   - $_" -ForegroundColor Yellow }
    throw 'Apply refused'
  }

  $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
  $bk = Join-Path $Cfg.Root ".sgb-backup\$stamp"
  [void][System.IO.Directory]::CreateDirectory($bk)
  $manifest = @()
  foreach ($p in $plan) {
    if (Test-Path -LiteralPath $p.Dest) {
      $b = Join-Path $bk ($p.Rel -replace '/', '\')
      [void][System.IO.Directory]::CreateDirectory((Split-Path $b -Parent))
      [System.IO.File]::Copy($p.Dest, $b, $true)
      $manifest += "MODIFIED|$($p.Rel)"
    } else { $manifest += "NEW|$($p.Rel)" }
  }
  Set-Content -LiteralPath (Join-Path $bk 'manifest.txt') $manifest -Encoding UTF8

  $arc = [System.IO.Compression.ZipFile]::OpenRead($zipFull)
  try {
    foreach ($e in $arc.Entries) {
      if (-not $e.Name) { continue }
      $rel = ($e.FullName -replace '\\', '/') -replace '^\./', ''
      $dest = [System.IO.Path]::GetFullPath((Join-Path $Cfg.Root $rel))
      [void][System.IO.Directory]::CreateDirectory((Split-Path $dest -Parent))
      [System.IO.Compression.ZipFileExtensions]::ExtractToFile($e, $dest, $true)
    }
  } finally { $arc.Dispose() }
  Ensure-Exclude
  Ok "Applied $($plan.Count) file(s). Backup: .sgb-backup\$stamp  (undo with .\sgb.ps1 revert)"
  $plan | ForEach-Object { Write-Host "   $($_.Rel)" }

  try { Invoke-Lint; Ok 'Type check passed' }
  catch { Bad "Type check failed: $($_.Exception.Message)"; Warn 'Run .\sgb.ps1 revert to undo this apply.' }
  Info 'If the dev server is running, refresh http://localhost:3000 and look at it.'
}

function Invoke-Revert {
  $dir = Join-Path $Cfg.Root '.sgb-backup'
  $last = @(Get-ChildItem -LiteralPath $dir -Directory -ErrorAction SilentlyContinue | Where-Object { $_.Name -notlike '*.reverted' } | Sort-Object Name) | Select-Object -Last 1
  if (-not $last) { throw 'No backup to revert' }
  $m = Get-Content -LiteralPath (Join-Path $last.FullName 'manifest.txt') -Encoding UTF8
  foreach ($line in $m) {
    if (-not $line) { continue }
    $kind, $rel = $line -split '\|', 2
    $dest = Join-Path $Cfg.Root $rel
    if ($kind -eq 'MODIFIED') { [System.IO.File]::Copy((Join-Path $last.FullName ($rel -replace '/', '\')), $dest, $true) }
    elseif ($kind -eq 'NEW' -and (Test-Path -LiteralPath $dest)) { [System.IO.File]::Delete($dest) }
  }
  Rename-Item -LiteralPath $last.FullName -NewName ($last.Name + '.reverted')
  Ok "Reverted $($last.Name)"
}

# ---------------- inventory ----------------
function New-Inventory {
  $root = $Cfg.Root
  $out = New-Object System.Collections.Generic.List[string]
  $skip = '\\(node_modules|\.next|\.git|\.vercel|out|dist|\.sgb-backup)\\'
  $files = @(Get-ChildItem -LiteralPath $root -Recurse -File -ErrorAction SilentlyContinue | Where-Object { $_.FullName -notmatch $skip })
  $rel = { param($f) $f.FullName.Substring($root.Length + 1).Replace('\', '/') }

  $out.Add("# INVENTORY $(Get-Date -Format 'yyyy-MM-dd HH:mm')  (env var NAMES only, never values)")
  $out.Add("node $(node -v)   npm $(npm -v)   branch $(git rev-parse --abbrev-ref HEAD)")
  $out.Add('')
  $out.Add('## package.json')
  $pj = Get-Content -LiteralPath (Join-Path $root 'package.json') -Raw -Encoding UTF8 | ConvertFrom-Json
  $out.Add("name: $($pj.name)")
  $out.Add('scripts: ' + (($pj.scripts.PSObject.Properties | ForEach-Object { "$($_.Name)=$($_.Value)" }) -join ' | '))
  $out.Add('dependencies: ' + (($pj.dependencies.PSObject.Properties | ForEach-Object { "$($_.Name)@$($_.Value)" }) -join ', '))
  if ($pj.devDependencies) { $out.Add('devDependencies: ' + (($pj.devDependencies.PSObject.Properties | ForEach-Object { "$($_.Name)@$($_.Value)" }) -join ', ')) }
  $out.Add('')
  $out.Add('## env var names')
  Get-ChildItem -LiteralPath $root -Force -Filter '.env*' -File -ErrorAction SilentlyContinue | ForEach-Object {
    $names = @(Get-Content -LiteralPath $_.FullName | ForEach-Object { if ($_ -match '^\s*([A-Za-z0-9_]+)\s*=') { $Matches[1] } })
    $out.Add("$($_.Name): " + ($names -join ', '))
  }
  $out.Add('')
  $out.Add("## files ($($files.Count))  path | lines")
  foreach ($f in ($files | Select-Object -First 500)) {
    $n = ''
    if ($f.Extension -match '^\.(tsx?|jsx?|mjs|css|json|md)$' -and $f.Length -lt 500KB) { $n = (Get-Content -LiteralPath $f.FullName -ErrorAction SilentlyContinue | Measure-Object -Line).Lines }
    $out.Add("$(& $rel $f) | $n")
  }
  $src = @($files | Where-Object { $_.Extension -match '^\.(tsx?|jsx?|mjs)$' })
  $find = {
    param($title, $pattern)
    $out.Add(''); $out.Add("## $title")
    if ($src.Count -gt 0) {
      Select-String -LiteralPath @($src | ForEach-Object { $_.FullName }) -Pattern $pattern -List -ErrorAction SilentlyContinue |
        ForEach-Object { $out.Add($_.Path.Substring($root.Length + 1).Replace('\', '/')) }
    }
  }
  & $find 'client components ("use client")' "['""]use client['""]"
  & $find 'supabase usage' 'supabase'
  & $find 'network calls (fetch / axios / api routes)' 'fetch\(|axios|/api/'
  & $find 'external links (messenger / crm / maps)' 'm\.me|crm\.fluxpoint|maps\.google'
  & $find 'form submit / onSubmit handlers' 'onSubmit|<form'

  $path = Join-Path $root 'INVENTORY.txt'
  Set-Content -LiteralPath $path $out -Encoding UTF8
  Ensure-Exclude
  Ok "Wrote $path - attach this file in chat (it contains no secret values)."
}

switch ($Command.ToLower()) {
  'start' {
    git fetch --all --quiet 2>$null
    $exists = git branch --list $Cfg.WorkBranch
    if ($exists) { Run git @('checkout', $Cfg.WorkBranch) } else { Run git @('checkout', '-b', $Cfg.WorkBranch) }
    Ok "On branch $($Cfg.WorkBranch). Nothing is pushed or deployed by this script."
  }
  'open'      { code $Cfg.Root }
  'dev'       { Run $Cfg.Pm @('run', 'dev') }
  'devwin'    {
    Start-Process powershell -ArgumentList @('-NoExit', '-ExecutionPolicy', 'Bypass', '-Command', "Set-Location '$($Cfg.Root)'; $($Cfg.Pm) run dev")
    Ok "Dev server starting in a new window. Wait for 'Ready', then run .\sgb.ps1 content"
  }
  'lint'      { Invoke-Lint }
  'build'     { Invoke-Build }
  'content'   { Test-Content $Cfg.DevUrl }
  'live'      { Test-Content $Cfg.LiveUrl }
  'guard'     { Test-Guard }
  'check'     { Test-Guard; Invoke-Lint; Invoke-Build; Ok 'check complete' }
  'baseline'  {
    Info 'Baseline on untouched code (run BEFORE applying UI changes)'
    Invoke-Lint; Invoke-Build; Test-Content $Cfg.LiveUrl
    Ok 'Baseline complete.'
  }
  'all'       {
    Test-Guard; Invoke-Lint; Invoke-Build
    Test-Content $Cfg.DevUrl
    Ok 'ALL CHECKS PASSED. Still test by hand: menu select, estimator, reservation to Messenger, CRM join link, card flip.'
  }
  'inventory' { New-Inventory }
  'pack'      { New-Pack }
  'apply'     { Invoke-Apply }
  'revert'    { Invoke-Revert }
  'done'      { Set-RoadmapItem ($Rest -join ' ') 'done' }
  'wip'       { Set-RoadmapItem ($Rest -join ' ') 'wip' }
  'undo'      { Set-RoadmapItem ($Rest -join ' ') 'undo' }
  'status'    { Show-Status }
  default {
    @'
sgb.ps1 commands
  start          create/switch to branch redesign/visual-only
  open           open project in VS Code
  devwin         start dev server in a NEW window (use this one)
  dev            start dev server in this window (blocks it)
  inventory      write INVENTORY.txt (structure, scripts, env NAMES, backend touchpoints)
  pack f1 f2 ..  bundle files into PACK.txt to attach in chat (refuses .env files)
  apply x.zip    apply a zip of edited files: guard-checks paths, backs up, extracts, type-checks
  revert         undo the last apply
  baseline       lint/typecheck + build + live content check, on untouched code
  check          guard + lint/typecheck + build (build skipped if dev server is up)
  content        locked wording + prices vs dev server
  live           locked wording + prices vs live site
  guard          fail if backend/env/deploy files changed (wording files need -allowcontent)
  all            check + content (works with dev server running)
  done "text"    tick a roadmap item (must match exactly one) + changelog row
  wip "text"     mark a roadmap item in progress
  undo "text"    untick an item and remove its changelog row
  status         roadmap progress + git status
'@ | Write-Host
  }
}
