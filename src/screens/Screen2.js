import React, { Component } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Alert,
  Image, TouchableOpacity, NativeModules, Dimensions,SafeAreaView,
  PixelRatio,TextInput
} from 'react-native';
import I18n, { getLanguages } from 'react-native-i18n';
import Translation from './Translation';

import { localstor } from './LocalStore';

import COLOR from '../styles/Color';
import styles from '../styles/Styles';

export default class App extends Component {

  constructor() {
    super();
    this.state = {
    };
  }


  render() {
    return (
         <SafeAreaView>
            <ScrollView keyboardShouldPersistTaps={'handled'}>
                <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={[styles.textitem,{color:"black",fontSize: 20,}]}> {I18n.t("search_adv")} </Text>
                </View>
                  <View style={styles.cardView_test}>
                    
                  </View>

                <View style={styles.body}>
                <View style={styles.mainScreenBox}>
                         <View style={{ marginTop:'-40%',}}>
                            <Text style={styles.textitem}>{I18n.t("no_of_cattle")} *</Text>
                            <TextInput
                                ref={'no_of_cattle'}
                                returnKeyType='next'
                                placeholder={I18n.t("no_of_cattle")} 
                                keyboardType="numeric"
                                onChangeText={no_of_Ctl_P => this.setState({ no_of_Ctl_P })}
                                placeholderTextColor="#6F6E6E"
                                maxLength={10}
                                style={styles.txtinput_test}
                                value={this.state.no_of_Ctl_P}
                            ></TextInput>
                        </View>
                    </View>
                
                  <View style={styles.bodyContent}>
                  
                    <View style={styles.cardcontiner}>
                    
                    </View>
                  </View>
                </View>
              </View>
            </ScrollView>
          </SafeAreaView>
    );
  }
}