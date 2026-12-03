// free signals: https://194-242-56-10.sslip.io/m/gh
// SPDX-License-Identifier: AGPL-3.0-only

import { parseInputOptionsCached, resolveInput } from '../utils';

export function timeframe(context: any) {
    return (...args: any[]) => {
        const options = parseInputOptionsCached(context, args);
        return resolveInput(context, options, 'timeframe');
    };
}
