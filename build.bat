@echo off
rem Build libbanjok with clang (GNU-style driver from Visual Studio's LLVM component) + Ninja.
call "%~dp0..\EarthwormJimRe3D\tools\vsenv.bat" cmake -S "%~dp0." -B "%~dp0build" -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_C_COMPILER=clang -DBANJO_SHARED=ON
if errorlevel 1 exit /b 1
call "%~dp0..\EarthwormJimRe3D\tools\vsenv.bat" cmake --build "%~dp0build"
