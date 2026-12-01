#include <stddef.h>
__attribute__((import_module("math"),import_name("sin"))) float host_sin(float);
__attribute__((import_module("math"),import_name("cos"))) float host_cos(float);
__attribute__((import_module("math"),import_name("atan2"))) float host_atan2(float,float);
float atan2f(float y,float x){return host_atan2(y,x);}
float sinf(float x){return host_sin(x);}
float cosf(float x){return host_cos(x);}
void *memcpy(void *restrict d,const void *restrict s,size_t n){volatile unsigned char *out=d;const unsigned char *in=s;for(size_t i=0;i<n;i++)out[i]=in[i];return d;}
void *memset(void *d,int value,size_t n){volatile unsigned char *out=d;for(size_t i=0;i<n;i++)out[i]=(unsigned char)value;return d;}
