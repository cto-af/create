import {foo} from '{{name}}';
import {test} from 'qunit';

test('foo returns 2', assert => {
  assert.strictEqual(foo(), 2);
});
