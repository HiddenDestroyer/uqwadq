// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// SPDX-License-Identifier: AGPL-3.0-only

import { PineArrayObject } from '../PineArrayObject';
import { arrayStore } from '../capacity';

export function clear(context: any) {
    return (id: PineArrayObject): void => {
        const plain = arrayStore(id);
        plain.length = 0;
    };
}

