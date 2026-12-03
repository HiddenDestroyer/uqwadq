// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 LuxAlgo

/**
 * Constant for order sizing type: cash
 * Used in default_qty_type parameter
 */
export function cash(context: any) {
    return () => 'cash';
}
