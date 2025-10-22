import { describe, expect, it } from 'vitest';
import { Ai as AiDll, icons } from '../src/index.js';
import Ai from '../src/ai.js';

import ckeditor from './../theme/icons/ckeditor.svg';

describe( 'CKEditor5 Ai DLL', () => {
	it( 'exports Ai', () => {
		expect( AiDll ).to.equal( Ai );
	} );

	describe( 'icons', () => {
		it( 'exports the "ckeditor" icon', () => {
			expect( icons.ckeditor ).to.equal( ckeditor );
		} );
	} );
} );
