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
        var token = props.navigation.state.params.token

        this.state = {
          UserEmail: '',
          token_:token,
          pwShow: true,
          isLoading: true,
          UserPassword: '',
          CpwShow: true,
          iconStyle_C: "ios-eye-off",
          iconStyle: "ios-eye-off",
          ConUserPassword: ''
        }
      
    }

    displayAlert = (msg) => {
      setTimeout(() => {
        Alert.alert(msg);
      }, 200)
    }
    UserForgotpassfunction =()  =>
    {

        const {UserPassword}=this.state;
        const {ConUserPassword}=this.state;

        if (UserPassword==ConUserPassword)
        {
          fetch(APIUrl.webserviceUrl +  "/rstpassotp", {
            method: 'POST',
            headers: {
              Authorization: "Bearer" + " " + this.state.token_,
              Accept: "application/json",
              "Content-Type": "application/json"
            },
                body: JSON.stringify({
                  password: UserPassword,
                  password_confirmation:ConUserPassword
                })
            })
          .then(response => response.json())
          .then(responseJson => {
            console.log(responseJson);
            if(responseJson.success==true)
            {
              this.displayAlert(I18n.t("Pass_change_success"));
              this.props.navigation.navigate('Login');
              Keyboard.dismiss();
            }
            else if(responseJson.errors.password){
              this.displayAlert(
  
                responseJson.errors.password.toString()
              );
            }
            

          });
        }
        else
        {
          Alert.alert(I18n.t("pw_not_match_top"), I18n.t("pw_not_match_btm"))
        }
      
        
    
    }
    changePwShow() {
        this.setState(prevState => ({
          iconStyle: prevState.iconStyle === "ios-eye" ? "ios-eye-off" : "ios-eye",
          pwShow: !prevState.pwShow
        }));
      }
      changeCPwShow() {
        this.setState(prevState => ({
            iconStyle_C: prevState.iconStyle_C === "ios-eye" ? "ios-eye-off" : "ios-eye",
            CpwShow: !prevState.CpwShow
        }));
    }
    render()
    {
        return(
        <View>
            {/* <Loader isLoading={this.state.isLoading} /> */}
            <SafeAreaView>
            <ScrollView keyboardShouldPersistTaps={'handled'} style={{ backgroundColor: 'transparent' }}>
            <View style={styles.mainScreenBox}>
              <Text style={styles.title}>{I18n.t("rest_pwd")}</Text>
              <View>
                <Text style={styles.textitem}>{I18n.t("new_pwd")}</Text>
                <View style={{ flexDirection: 'row',width:360,height:50 }}>
                  <TextInput
                    ref={'new_pwd'}
                    style={[styles.txtinput]}
                     secureTextEntry={this.state.pwShow}
                    onChangeText={UserPassword => this.setState({ UserPassword })}
                    placeholder={I18n.t("new_pwd")}
                    placeholderTextColor="#6F6E6E"
                    blurOnSubmit={false}
                    // onSubmitEditing={this.UserLoginFunction}
                    maxLength={30}>
                  </TextInput>
                  <Icon style={styles.icon} name={this.state.iconStyle} onPress={() => this.changePwShow()}></Icon>
                </View>
                <View>
                    <Text style={styles.textitem}>{I18n.t("c_pw")} *</Text>
                        <View style={{ flexDirection: 'row' ,width:360,height:50}}>
                          <TextInput
                               style={styles.txtinput}
                                secureTextEntry={this.state.CpwShow}
                                 onChangeText={ConUserPassword => this.setState({ ConUserPassword })}
                                placeholder={I18n.t("c_pw")}
                                  placeholderTextColor="#6F6E6E"
                                autoCorrect={false}
                                maxLength={30}>
                            </TextInput>
                        <Icon style={styles.icon} name={this.state.iconStyle_C} onPress={() => this.changeCPwShow()}></Icon>
                    </View>
                </View>
              </View>
              <TouchableOpacity style={[styles.AllBtn, { marginTop: 30 }]} onPress={this.UserForgotpassfunction} >
                <Text style={styles.btn_txt}>{I18n.t("verify")}</Text>
              </TouchableOpacity>
            </View>
            </ScrollView>
            </SafeAreaView>
        </View>
        );
    
    }
}
