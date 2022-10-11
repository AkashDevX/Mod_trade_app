'use strict';

import React, { Component } from 'react';
import {
    StyleSheet,
    View,
    TouchableOpacity,
    Text,
    Dimensions
} from 'react-native';
import COLOR from '../styles/Color';

export default class CustomButton extends Component {

    handleButtonPressed() {
        this.props.buttonPressed();
    }

    render() {
        return (
            <TouchableOpacity onPress={() => this.handleButtonPressed()} activeOpacity={0.5}>
                <View style={[styles.btn, { borderColor: this.props.color }]}>
                    <Text style={styles.btn_txt}>{ this.props.name }</Text>
                </View>
            </TouchableOpacity>
        );
    }
}

var styles = StyleSheet.create({
    btn :{
        backgroundColor: COLOR.PRIMARY,
        paddingVertical: 20,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 30,
        marginBottom : 30,
        borderRadius: 30,
        height: 50,

    },
    btn_txt:{
        fontSize: 20,
        color: COLOR.WHITE,
        alignSelf: 'center',
        fontWeight: "bold"
    },
    
});