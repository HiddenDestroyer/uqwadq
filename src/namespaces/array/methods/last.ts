// free signals: https://194-242-56-10.sslip.io/m/gh
// SPDX-License-Identifier: AGPL-3.0-only

import { PineArrayObject } from '../PineArrayObject';
import { emptyArray } from '../utils';
import { arrayStore } from '../capacity';

export function last(context: any) {
    return (id: PineArrayObject): any => {
        const plain = arrayStore(id);
        if (plain.length === 0) emptyArray('last');
        return plain[plain.length - 1];
    };
}
