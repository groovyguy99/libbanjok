#ifndef BK_WASM_MATH
#define BK_WASM_MATH
#define isfinite(x) __builtin_isfinite(x)
float sinf(float);
static inline float fmaxf(float a,float b){return a>b?a:b;}
static inline float fminf(float a,float b){return a<b?a:b;}
float cosf(float);
float atan2f(float,float);
static inline float sqrtf(float x){return __builtin_sqrtf(x);}
static inline float fabsf(float x){return __builtin_fabsf(x);}
#endif
