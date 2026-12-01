Texture diagnosis: exporter omitted SP_TextureState s/t and tile shifts, then
SM64 adapter forced repeat on every texture. Original Banjo draws use 0.5 s/t;
53 textured draws clamp in both axes. Corrected in core and adapter. Native UV
reference test covers all seven forms and checks 2685 textured vertices.

Audio: previous code opened only the default SDL device at requested 32 kHz
and permanently selected audio_null on failure. Revision negotiates native
format, uses an explicit SDL stream for 32 kHz conversion, attempts other
real drivers/endpoints, and records failures. Windows silence was not
reproduced here; driver/format fallback is a corrective path, not a proven
root-cause diagnosis. SDL real conversion/queue API tested at 48 kHz dummy
output. Target Windows rendering and speakers still require user confirmation.
