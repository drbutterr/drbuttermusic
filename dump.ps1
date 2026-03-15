=0
Get-Content index.html | ForEach-Object {
  ++
  if ( -gt 330 -and  -lt 460) {
    '{0:0000}: {1}' -f , 
  }
}
