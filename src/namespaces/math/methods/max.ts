// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// SPDX-License-Identifier: AGPL-3.0-only

import { Series } from '../../../Series';

export function max(context: any) {
    return (...source: any[]) => {
        const args = source.map((e) => Series.from(e).get(0));
        return Math.max(...args);
    };
}

