import React, { Component} from "react";
import {Text ,View} from "react-native";
import Icon from 'react-native-vector-icons/FontAwesome';
import { NavigationEvents } from 'react-navigation';

class NavigationEvents extends Component{

    render(){
        return(
            <View>
                
                <NavigationEvents
                    onWillFocus={payload => console.log('will focus', payload)}
                    onDidFocus={payload => console.log('did focus', payload)}
                    onWillBlur={payload => console.log('will blur', payload)}
                    onDidBlur={payload => console.log('did blur', payload)}
                />
                
                <Text>Hi</Text>
                <Icon name="rocket" size={30} color="#900" />

            </View>    
        )
    }
}

export default NavigationEvents;