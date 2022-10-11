import { Alert, BackHandler, Keyboard, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { Component } from 'react';

import { APIUrl } from '../api/APIUrl';
import I18n from 'react-native-i18n';
import Icon from 'react-native-vector-icons/Ionicons';
import Loader from './Loader';
import { localstor } from './LocalStore';
import styles from '../styles/Styles';

export default class ForgotPassword extends Component {

    constructor(props) {
        super(props)
        this.state = {
            phone_no: '',
            isLoading: true,
         
        }
      
    }
    displayAlert = (msg) => {
      setTimeout(() => {
        Alert.alert(msg);
      }, 200)
    }

    UserForgotpassfunction =()  =>
    {
            const { phone_no } = this.state;
            
        
            fetch(APIUrl.webserviceUrl +  "/resetbyotp", {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                    body: JSON.stringify({
                    phone: phone_no,
                    })
                })
              .then(response => response.json())
              .then(responseJson => {
                // if (phone_no.length < 10) {
                //   Alert.alert("Invalid number");
                //   Keyboard.dismiss();
                // } else if(responseJson.data === null || responseJson.data === []){
                //   Alert.alert(responseJson.message);
                // }else{
                  
                //     this.props.navigation.navigate('OTP', {
                //       phone: this.state.phone_no, });
                //   }
                if(phone_no.length < 10)
                {
                  this.displayAlert(I18n.t("invalid_no"));
                    Keyboard.dismiss();
                }

                else if (responseJson.success == true) {
                    
                  this.props.navigation.navigate('OTP', {
                      phone: this.state.phone_no, });
                  Keyboard.dismiss();
                }
                else
                {
                  Alert.alert("", responseJson.message);    
                }
                
              })
              .catch(error => {
                console.error(error);
              });
              
         
        // this.props.navigation.navigate('OTP')
    
    }

    render()
    {
        return(
        <View>
            {/* <Loader isLoading={this.state.isLoading} /> */}
            <SafeAreaView>
            <ScrollView keyboardShouldPersistTaps={'handled'} style={{ backgroundColor: 'transparent' }}>
            <View style={styles.mainScreenBox}>
              <Text style={styles.title}>{I18n.t("forgt_pwd")}</Text>
              <View>
                <Text style={styles.textitem}>{I18n.t("mob_nos")}</Text>
                <TextInput
                  ref={'email'}
                  returnKeyType='next'
                  keyboardType="numeric"
                  style={styles.txtinput}
                  onChangeText={phone_no => this.setState({ phone_no })}
                  placeholder="07XXXXXXXX"
                  blurOnSubmit={false}
                  placeholderTextColor="#6F6E6E"
                  maxLength={10}>
                </TextInput>
              </View>
              <TouchableOpacity style={[styles.AllBtn, { marginTop: 30 }]} onPress={this.UserForgotpassfunction} >
                <Text style={styles.btn_txt}>{I18n.t("send")}</Text>
              </TouchableOpacity>
            </View>
            </ScrollView>
            </SafeAreaView>
        </View>
        );
    
    }
}
