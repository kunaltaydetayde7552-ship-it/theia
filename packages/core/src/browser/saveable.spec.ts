// *****************************************************************************
// Copyright (C) 2026 EclipseSource and others.
//
// This program and the accompanying materials are made available under the
// terms of the Eclipse Public License v. 2.0 which is available at
// http://www.eclipse.org/legal/epl-2.0.
//
// This Source Code may also be made available under the following Secondary
// Licenses when the conditions for such availability set forth in the Eclipse
// Public License v. 2.0 are satisfied: GNU General Public License, version 2
// with the GNU Classpath Exception which is available at
// https://www.gnu.org/software/classpath.html
//
// SPDX-License-Identifier: EPL-2.0 OR GPL-2.0-only WITH Classpath-exception-2.0
// *****************************************************************************

import { enableJSDOM } from './test/jsdom.js';
let disableJSDOM = enableJSDOM();
import { expect } from 'chai';
import { Widget } from '@lumino/widgets';
import { lock, unlock } from './widgets/widget.js';
import { setDirty } from './saveable.js';

disableJSDOM();

describe('setDirty', () => {
    before(() => {
        disableJSDOM = enableJSDOM();
    });

    after(() => {
        disableJSDOM();
    });

    it('removes the dirty marker after a title is unlocked', () => {
        const widget = new Widget();
        try {
            setDirty(widget, true);
            lock(widget.title);
            unlock(widget.title);
            setDirty(widget, false);
            expect(widget.title.className.split(/\s+/)).not.to.include('theia-mod-dirty');
        } finally {
            widget.dispose();
        }
    });

    it('preserves other title classes when changing dirty state', () => {
        const widget = new Widget();
        try {
            widget.title.className = 'custom-title-class';
            setDirty(widget, true);
            expect(widget.title.className.split(/\s+/)).to.include.members(['custom-title-class', 'theia-mod-dirty']);
            setDirty(widget, false);
            expect(widget.title.className).to.equal('custom-title-class');
        } finally {
            widget.dispose();
        }
    });
});
