=0
Get-Content index.html | ForEach-Object {
  ++
  '{0:0000}: {1}' -f , 
}
