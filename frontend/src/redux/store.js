import { legacy_createStore as createStore } from 'redux';
import { cartReducer } from './reducers';

const store = createStore(cartReducer);

export default store;