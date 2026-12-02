@echo off
setlocal DisableDelayedExpansion
title LDH - Acceso directo a Fusion AddIns
echo.
echo LDH - Configurar acceso directo a la carpeta original de Fusion.
echo Solo registra un enlace para el usuario actual de Windows.
echo No cambia, mueve ni lee los archivos de Fusion.
echo No requiere permisos de administrador.
echo.
choice /C SN /N /M "Registrar el acceso directo? (S/N): "
if not errorlevel 1 exit /b 1
if errorlevel 2 exit /b 0
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -NonInteractive -Command "$ErrorActionPreference='Stop'; $folder=Join-Path ([Environment]::GetFolderPath('ApplicationData')) 'Autodesk\Autodesk Fusion 360\API\AddIns'; if(-not (Test-Path -LiteralPath $folder -PathType Container)){throw 'No se encuentra la carpeta AddIns del usuario actual.'}; $exe=Join-Path $env:SystemRoot 'explorer.exe'; if(-not (Test-Path -LiteralPath $exe -PathType Leaf)){throw 'No se encuentra el Explorador de Windows.'}; if($folder.Contains([char]37) -or $exe.Contains([char]37)){throw 'Ruta no compatible con este acceso directo.'}; $q=[char]34; $command=[string]$q+$exe+$q+' '+$q+$folder+$q; $sub='Software\Classes\ldh-fusion-addins'; $existing=[Microsoft.Win32.Registry]::CurrentUser.OpenSubKey($sub); if($existing){$owner=$existing.GetValue('LDHOwner',''); $existing.Close(); if($owner -ne 'LDH-Fusion-AddIns-R3'){throw 'Ya existe una asociacion distinta. No se modificara.'}}else{$other=[Microsoft.Win32.Registry]::ClassesRoot.OpenSubKey('ldh-fusion-addins');if($other){$other.Close();throw 'Ya existe una asociacion del sistema. No se modificara.'}}; $key=[Microsoft.Win32.Registry]::CurrentUser.CreateSubKey($sub); try{$key.SetValue('LDHOwner','LDH-Fusion-AddIns-R3');$key.SetValue('','URL:LDH Fusion AddIns');$key.SetValue('URL Protocol','');$open=$key.CreateSubKey('shell\open\command');try{$open.SetValue('',$command);if($open.GetValue('') -ne $command){throw 'No se pudo verificar el registro.'}}finally{$open.Close()}}finally{$key.Close()}; Write-Host 'Acceso directo registrado correctamente.'; Write-Host $folder"
if errorlevel 1 (
 echo.
 echo No se pudo configurar el acceso directo.
 echo Si el equipo tiene restricciones de empresa, consulta con informatica.
 pause
 exit /b 1
)
echo.
echo Vuelve a LDH y pulsa ABRIR CARPETA DE COMPLEMENTOS.
echo Chrome puede pedirte confirmacion para abrir el Explorador.
pause
endlocal
