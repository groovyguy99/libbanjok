#ifndef BK_WASM_STRING
#define BK_WASM_STRING
#include <stddef.h>
void *memcpy(void *restrict dst,const void *restrict src,size_t count);
void *memset(void *dst,int value,size_t count);
#endif
