import { configureStore, createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getProducts } from './service/productservice';
import { thunk } from 'redux-thunk';

export const fetchProducts = createAsyncThunk(
  'getProducts/fetchProducts',
  async () => {
    const products = await getProducts(); // Direct array from Spring Boot
    
    console.log('✅ Raw API Response:', products);
    
    // Handle if products is not an array (error case)
    if (!Array.isArray(products)) {
      console.warn('⚠️ Products is not an array:', products);
      return { veg: [], nonveg: [] };
    }
    
    const veg = products.filter(item => item.category === 'veg');
    const nonveg = products.filter(item => item.category === 'nonveg');
    
    console.log('✅ Filtered - Veg items:', veg.length);
    console.log('✅ Filtered - NonVeg items:', nonveg.length);
    
    return { veg, nonveg };
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    Veg: [],
    NonVeg: [],
    status: ''
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.status = 'loading';
    })
    .addCase(fetchProducts.fulfilled, (state, action) => {
      state.status = 'succeeded';
      state.Veg = action.payload.veg || [];
      state.NonVeg = action.payload.nonveg || [];
    })
    .addCase(fetchProducts.rejected, (state, action) => {
      state.status = 'failed';
      state.error = action.error.message;
    });
  },
});

const purchaseHistorySlice = createSlice({
  name: 'purchaseHistory', // FIXED: was 'pruchaseHistory'
  initialState: [],
  reducers: {
    addPurchase: (state, action) => {
      state.push(action.payload);
    }
  }
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const item = state.find((item) => item.name === action.payload.name);
      if (item) {
        item.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },
    incrementQuantity: (state, action) => {
      const item = state.find((item) => item.name === action.payload.name);
      if (item) {
        item.quantity += 1;
      }
    },
    decrementQuantity: (state, action) => {
      const item = state.find((item) => item.name === action.payload.name);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      } else {
        const index = state.findIndex((item) => item.name === action.payload.name);
        if (index !== -1) state.splice(index, 1);
      }
    },
    removeFromCart: (state, action) => {
      const index = state.findIndex((item) => item.name === action.payload.name);
      if (index !== -1) state.splice(index, 1);
    },
    clearCart: () => [],
  }
});

export const store = configureStore({
  reducer: {
    products: productSlice.reducer,
    cart: cartSlice.reducer,
    purchaseHistory: purchaseHistorySlice.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(thunk)
});

export const { addToCart, incrementQuantity, decrementQuantity, removeFromCart, clearCart } = cartSlice.actions;
export const { addPurchase } = purchaseHistorySlice.actions;
export default store;
