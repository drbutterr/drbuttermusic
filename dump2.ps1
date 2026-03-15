=0
Get-Content index.html | ForEach-Object {
   =  + 1
  if ( -gt 330 -and  -lt 460) {
    '{0:0000}: {1}' -f , 
  }
}
