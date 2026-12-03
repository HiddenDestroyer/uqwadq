// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// SPDX-License-Identifier: AGPL-3.0-only

import { PineArrayObject } from '../PineArrayObject';
import { arrayStore } from '../capacity';

export function size(context: any) {
    return (id: PineArrayObject): number => {
        const plain = arrayStore(id);
        return plain.length;
    };
}

