$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$pack_name = Split-Path -Leaf $scriptDir

$packs = "$home\Desktop\MC projects" # edit this to your proj directory
$mojang = "$home/AppData/Roaming/Minecraft Bedrock/Users/Shared/games/com.mojang"

Remove-Item -r -Path "$mojang/development_behavior_packs/$pack_name" 
New-Item -ItemType SymbolicLink `
    -Path "$mojang/development_behavior_packs/$pack_name" `
    -Target "$packs/$pack_name/BP"

Remove-Item -r -Path "$mojang/development_resource_packs/$pack_name" 
New-Item -ItemType SymbolicLink `
    -Path "$mojang/development_resource_packs/$pack_name" `
    -Target "$packs/$pack_name/RP"