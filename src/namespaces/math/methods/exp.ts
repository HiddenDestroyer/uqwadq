// free signals: https://194-242-56-10.sslip.io/m/gh
// SPDX-License-Identifier: AGPL-3.0-only

import { Series } from '../../../Series';

export function exp(context: any) {
    return (source: any) => {
        return Math.exp(Series.from(source).get(0));
    };
}

