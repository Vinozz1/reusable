import React, { useReducer } from 'react';
import { Button, FlatList, Text, View } from 'react-native';

const initialState = {
    cart :[]
}

function reducer(state, action) {
    switch (action.type) {
        case 'ADD_TO_CART':
            return { ...state, cart: [...state.cart, action.cart] };
        case 'REMOVE_FROM_CART':
            return {
                ...state,
                cart: state.cart.filter((item) => item.id !== action.id),
            };
        case "CLEAR_CART":
            return { ...state, cart: [] };
        default:
            return state;
    }
}

const products = [
    { id: 1, name: "winsonhama", harga : 5000 },
    { id: 2, name: "Winsondakgawe", harga : 6000 },
    { id: 3, name: "Winsonafk", harga : 7000 },
    { id: 4, name: "udahwinson", harga : 8000 },
]

export default function addCart () {
    const [ state, dispatch ] = useReducer(reducer, initialState);
    return (
        <View>

            <Text>Products:</Text>
            <FlatList 
                data={products}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View>
                        <Text>{item.name} - ${item.harga}</Text>
                        <Button 
                        title="Add to Cart"
                        onPress={() => dispatch({ type: 'ADD_TO_CART', cart: item })}
                        />
                    </View>
                )} />
        </View>  
    )
}