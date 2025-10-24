import React, { useReducer } from 'react';
import { FlatList, ScrollView, Text, View } from 'react-native';
import Card from '../app_reuseable/components/Card';
import CusButton from '../app_reuseable/components/CusButton';
import Header from '../app_reuseable/components/Header';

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
        <ScrollView>
            <Header title="SHOPPING CART" />

            <Text style={{ fontSize: 18, fontWeight: 'bold', margin: 20 }}>Products:</Text>
            <FlatList
                data={products}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <Card
                        title={item.name}
                        no={item.id}
                        subTitle={`Price: $${item.harga}`}
                    >
                        <View style={{ marginTop: 10 }}>
                            <CusButton
                                title="Add to Cart"
                                onPress={() => dispatch({ type: 'ADD_TO_CART', cart: item })}
                            />
                        </View>
                    </Card>
                )} />

            <Text style={{ fontSize: 18, fontWeight: 'bold', margin: 20 }}>
                Cart Items: {state.cart.length}
            </Text>

            {state.cart.length > 0 && (
                <View style={{ margin: 20 }}>
                    <CusButton
                        title="Clear Cart"
                        onPress={() => dispatch({ type: 'CLEAR_CART' })}
                    />
                </View>
            )}
        </ScrollView>
    )
}