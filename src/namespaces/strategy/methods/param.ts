// free signals: https://194-242-56-10.sslip.io/m/gh
// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 LuxAlgo

import { Series } from '../../../Series';

/**
 * Parameter wrapper for strategy namespace
 * Type B - Simple Unwrapping (like input, array, map, matrix)
 */
export function param(context: any) {
    return (source: any, index?: number) => {
        return Series.from(source).get(index || 0);
    };
}
