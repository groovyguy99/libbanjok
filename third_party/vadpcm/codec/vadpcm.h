// Copyright 2022 Dietrich Epp.
// This file is part of VADPCM. VADPCM is licensed under the terms of the
// Mozilla Public License, version 2.0. See LICENSE.txt for details.
#pragma once
// VADPCM encoding and decoding.

#include <stdalign.h>
#include <stddef.h>
#include <stdint.h>

#define VADPCM_MAJOR_VERSION 1
#define VADPCM_MINOR_VERSION 0

#ifdef __cplusplus
#define VADPCM_RESTRICT
extern "C" {
#else
#define VADPCM_RESTRICT restrict
#endif

// Library error codes.
typedef enum {
    // No error (success). Equal to 0.
    kVADPCMErrNone,

    // Invalid data.
    kVADPCMErrInvalidData,

    // Invalid encoding parameters.
    kVADPCMErrInvalidParams,

    // Memory allocation failed.
    kVADPCMErrMemory,
} vadpcm_error;

// Return the short name of the VADPCM error code. Returns NULL for unknown
// error codes.
const char *vadpcm_error_name(vadpcm_error err);

enum {
    // The number of samples in a VADPCM frame.
    kVADPCMFrameSampleCount = 16,

    // The number of bytes in an encoded VADPCM frame.
    kVADPCMFrameByteSize = 9,

    // The maximum supported predictor order. Do not change this value. This is
    // chosen to make the decoder state the same size as a 128-bit vector.
    kVADPCMMaxOrder = 8,

    // The maximum supported number of predictors. This is limited by the format
    // of VADPCM frames, which only use four bits to encode the predictor index.
    kVADPCMMaxPredictorCount = 16,

    // The number of samples in a VADPCM vector. This is likely chosen to equal
    // the number of 16-bit samples that can fit in a vector register in the
    // Nintendo 64 Reality Signal Processor, which has 128-bit vector registers.
    // Conveniently, this is a common size for modern SIMD architectures.
    kVADPCMVectorSampleCount = 8,

    // The predictor order when encoding. Other values are not supported. Do not
    // change this value.
    kVADPCMEncodeOrder = 2,
};

// A vector of sample data.
struct vadpcm_vector {
    alignas(16) short v[kVADPCMVectorSampleCount];
};

// Specification for a codebook.
//
// The number of vectors in a codebook is equal to the predictor count
// multiplied by the order.
struct vadpcm_codebook_spec {
    // The number of predictor coefficient sets in the codebook. Must be
    // positive. The most common value seen here is 4.
    int predictor_count;

    // The number of predictor coefficients in each set. Only the number 2 has
    // been observed here.
    int order;
};

// Decode VADPCM-encoded audio.
//
// Arguments:
//   predictor_count: Number of predictors in codebook
//   order: Predictor order in codebook
//   codebook: Array of predictor_count * order vectors in codebook
//   state: Decoder state, initially zero
//   frame_count: Number of frames of VADPCM to decode
//   dest: Output array of frame_count * kVADPCMFrameSampleCount elements
//   src: Input array of frame_count * kVADPCMFrameByteSize bytes
//
// Error codes:
//   kVADPCMErrInvalidData: Predictor index out of range.
vadpcm_error vadpcm_decode(int predictor_count, int order,
                           const struct vadpcm_vector *VADPCM_RESTRICT codebook,
                           struct vadpcm_vector *VADPCM_RESTRICT state,
                           size_t frame_count, int16_t *VADPCM_RESTRICT dest,
                           const void *VADPCM_RESTRICT src);

// Dither applied to the residual before it is quantized to four bits.
typedef enum {
    // No dither. The residual is rounded to the nearest representable value,
    // which gives the lowest error energy. The error is correlated with the
    // signal, so what remains is heard as distortion rather than as noise.
    kVADPCMDitherNone,

    // Rectangular dither. A random value, uniformly distributed over one
    // quantization step, is added to the residual before it is rounded. This
    // decorrelates the error from the signal, so the error is heard as noise,
    // and costs about 3 dB of signal-to-noise ratio: the error variance is
    // d^2/6 rather than d^2/12, for a quantization step of d.
    kVADPCMDitherRectangular,
} vadpcm_dither;

#define VADPCM_DITHER_NAMES "none, rectangular"

// Return the name of a dither style, or return NULL if the input is invalid.
const char *vadpcm_dither_name(vadpcm_dither dither);

// Return the dither style with the given name, or return -1 if the input is not
// a valid dither style.
int vadpcm_dither_parse(const char *name);

typedef enum {
    // Automatically choose whichever algorithm is believed to be the best. May
    // make the choice based on other parameters.
    kVADPCMAssignmentAuto,

    // Maximum outlier assignment: generates new predictors by seeding them with
    // the frames that have the highest predictor error.
    kVADPCMAssignmentOutlier,

    // Algorithm similar to what is described in "An Algorithm for Vector
    // Quantizer Design", by Linde, Buzo & Gray (1980). The algorithm only
    // splits one predictor at a time.
    kVADPCMAssignmentLBGIncremental,
} vadpcm_assignment;

#define VADPCM_ASSIGNMENT_NAMES "auto, outlier, lbg-incremental"

// Return the name of an assignment algorithm, or return NULL if the input is
// invalid.
const char *vadpcm_assignment_name(vadpcm_assignment assignment);

// Return the assignment algorithm with the given name, or return -1 if the
// input is not a valid assignment algorithm.
int vadpcm_assignment_parse(const char *name);

// Standard minimum / maximum residuals for 4-bit residuals.
enum {
    kVADPCMStandardMinResidual = -8,
    kVADPCMStandardMaxResidual = 7,
};

// Parameters for VADPCM encoding.
struct vadpcm_params {
    // The number of predictors to put in the codebook.
    int predictor_count;

    // The dither to apply when quantizing residuals. Note that the zero value
    // is kVADPCMDitherNone; the vadpcm command-line tool defaults to
    // kVADPCMDitherRectangular instead.
    vadpcm_dither dither;

    // Predictor assignment algorithm. This changes how the codebook is
    // generated.
    vadpcm_assignment assignment;

    // The minimum and maximum residual values.
    int min_residual, max_residual;
};

// Default parameters for VADPCM encoding.
extern const struct vadpcm_params kVADPCMParamsDefault;

// Statistics about the VADPCM encoding.
struct vadpcm_stats {
    // The mean of the square of the original input signal.
    double signal_mean_square;

    // The mean of the square of the encoding error (the difference between the
    // original signal and the encoded signal).
    double error_mean_square;
};

// Encode PCM as VADPCM. The predictor order is kVADPCMEncodeOrder (2) and
// cannot be changed.
//
// All audio must be processed at once. This is because the audio data must be
// scanned multiple times: once to create the codebook and once to encode the
// data using the codebook.
//
// Arguments:
//   params: Encoding parameters
//   codebook: Output array of predictor_count * kVADPCMEncodeOrder vectors
//   frame_count: Number of frames of VADPCM to encode
//   dest: Output array of frame_count * kVADPCMFrameByteSize bytes
//   src: Input array of frame_count * kVADPCMFrameSampleCount elements
//   stats: If not NULL, this will be filled with stats about the encoding
//
// Error codes:
//   kVADPCMErrInvalidParams: Invalid encoding parameters.
vadpcm_error vadpcm_encode(const struct vadpcm_params *VADPCM_RESTRICT params,
                           struct vadpcm_vector *VADPCM_RESTRICT codebook,
                           size_t frame_count, void *VADPCM_RESTRICT dest,
                           const int16_t *VADPCM_RESTRICT src,
                           struct vadpcm_stats *stats);

// A raw VADPCM frame where the data has not been packed into a bitstream: the
// fields and residuals are struct members.
struct vadpcm_frame_raw {
    uint8_t shift;
    uint8_t predictor;
    uint8_t residual[kVADPCMFrameSampleCount];
};

// Encode PCM as VADPCM. The predictor order is kVADPCMEncodeOrder (2) and
// cannot be changed. Does not pack results into a bitstream, which is useful if
// you want to define your own bitstream.
//
// All audio must be processed at once. This is because the audio data must be
// scanned multiple times: once to create the codebook and once to encode the
// data using the codebook.
//
// Arguments:
//   params: Encoding parameters
//   codebook: Output array of predictor_count * kVADPCMEncodeOrder vectors
//   frame_count: Number of frames of VADPCM to encode
//   dest: Output array of frame_count elements
//   src: Input array of frame_count * kVADPCMFrameSampleCount elements
//   stats: If not NULL, this will be filled with stats about the encoding
//
// Error codes:
//   kVADPCMErrInvalidParams: Invalid encoding parameters.
vadpcm_error vadpcm_encode_raw(
    const struct vadpcm_params *VADPCM_RESTRICT params,
    struct vadpcm_vector *VADPCM_RESTRICT codebook, size_t frame_count,
    struct vadpcm_frame_raw *VADPCM_RESTRICT dest,
    const int16_t *VADPCM_RESTRICT src, struct vadpcm_stats *stats);

#ifdef __cplusplus
}
#endif
