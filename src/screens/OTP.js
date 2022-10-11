import React, { Component } from 'react';
import { Alert, Keyboard, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

import I18n from 'react-native-i18n';
import { APIUrl } from '../api/APIUrl';
import styles from '../styles/Styles';

export default class OTP extends Component {

    constructor(props) {
        super(props)
        var phone_numb = props.navigation.state.params.phone;

        this.state = {
            UserEmail: '',
            phone: phone_numb,
            isLoading: true,
            otp_no: null,
            val1: '',
            val2: '',
            val3: '',
            val4: '',
            val5: '',
            val6: '',
            valotp: '',
            token:''

        }

    }

    displayAlert = (msg) => {
        setTimeout(() => {
            Alert.alert(msg);
        }, 200)
    }
    UserResetpassfunction = () => {
        // this.setState.valotp =this.state.val1+this.state.val2+this.state.val3+this.state.val4+this.state.val5+this.state.val6;
        const { phone } = this.state;
        const { otp_no } = this.state;
        const { val1 } = this.state;
        const { val2 } = this.state;
        const { val3 } = this.state;
        const { val4 } = this.state;
        const { val5 } = this.state;
        const { val6 } = this.state;
        const valotp = `${val1}${val2}${val3}${val4}${val5}${val6}`;



        console.log(valotp);
        fetch(APIUrl.webserviceUrl + "/pasrstotpval", {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                phone: phone,
                otp: valotp,
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                // if (responseJson.data == []) {

                //     Alert.alert([], responseJson.message);
                    
                // }
                // else {
                //     this.props.navigation.navigate('ResetPassword');
                //     Keyboard.dismiss();
                // }
                console.log(responseJson);
                if(valotp.length <6)
                {
                    this.displayAlert(I18n.t("OTP_CHAR_MISS"));
                            
                }
                else  if(responseJson.data.valide == true)
                {
                    this.props.navigation.navigate('ResetPassword',{
                        token: responseJson.data.access_token, });
                    Keyboard.dismiss();
                }
                else if(responseJson.data.valide ==false)
                {
                    this.displayAlert(I18n.t("OTP_mistake"));
                }
                else
                {
                    Alert.alert("", responseJson.message);    
                }

            })
            .catch(error => {
                console.error(error);
            });


        //API has to be done and called here
        console.log(this.state.phone);
        // this.props.navigation.navigate('ResetPassword')

    }

    render() {
        return (
            <View>
                {/* <Loader isLoading={this.state.isLoading} /> */}
                <SafeAreaView>
                    <ScrollView keyboardShouldPersistTaps={'handled'} style={{ backgroundColor: 'transparent' }}>
                        <View style={styles.mainScreenBox}>
                            <Text style={styles.title}>{I18n.t("OTP")}</Text>

                            <Text style={[styles.textitem, { marginLeft: 100 }]}>{I18n.t("EnterOTP")}</Text>
                            <Text style={[styles.textitem, { marginLeft: 125, fontWeight: 'bold', marginTop: -10 }]}>{this.state.phone}</Text>
                            <View style={{ flexDirection: 'row' }}>
                                <TextInput
                                    ref={'val1'}
                                    returnKeyType='next'
                                    keyboardType="numeric"
                                    blurOnSubmit={false}
                                    placeholderTextColor="#6F6E6E"
                                    maxLength={1}
                                    textAlign='center'
                                    onChangeText={val1 => this.setState({ val1 })}
                                    value={this.state.val1}
                                    style={[styles.txtinput, { width: '50%', marginLeft: 10 }]}
                                >
                                </TextInput>
                                <TextInput
                                    ref={'val2'}
                                    returnKeyType='next'
                                    keyboardType="numeric"
                                    blurOnSubmit={false}
                                    placeholderTextColor="#6F6E6E"
                                    maxLength={1}
                                    textAlign='center'
                                    onChangeText={val2 => this.setState({ val2 })}
                                    value={this.state.val2}
                                    style={[styles.txtinput, { width: '50%', marginLeft: 10 }]}
                                >
                                </TextInput>
                                <TextInput
                                    ref={'val3'}
                                    returnKeyType='next'
                                    keyboardType="numeric"
                                    blurOnSubmit={false}
                                    placeholderTextColor="#6F6E6E"
                                    maxLength={1}
                                    textAlign='center'
                                    onChangeText={val3 => this.setState({ val3 })}
                                    value={this.state.val3}
                                    style={[styles.txtinput, { width: '50%', marginLeft: 10 }]}
                                >
                                </TextInput>
                                <TextInput
                                    ref={'val4'}
                                    returnKeyType='next'
                                    keyboardType="numeric"
                                    blurOnSubmit={false}
                                    placeholderTextColor="#6F6E6E"
                                    maxLength={1}
                                    textAlign='center'
                                    onChangeText={val4 => this.setState({ val4 })}
                                    value={this.state.val4}
                                    style={[styles.txtinput, { width: '50%', marginLeft: 10 }]}
                                >
                                </TextInput>
                                <TextInput
                                    ref={'val5'}
                                    returnKeyType='next'
                                    keyboardType="numeric"
                                    blurOnSubmit={false}
                                    placeholderTextColor="#6F6E6E"
                                    maxLength={1}
                                    textAlign='center'
                                    onChangeText={val5 => this.setState({ val5 })}
                                    value={this.state.val5}
                                    style={[styles.txtinput, { width: '50%', marginLeft: 10 }]}
                                >
                                </TextInput>
                                <TextInput
                                    ref={'val6'}
                                    returnKeyType='next'
                                    keyboardType="numeric"
                                    blurOnSubmit={false}
                                    placeholderTextColor="#6F6E6E"
                                    maxLength={1}
                                    textAlign='center'
                                    onChangeText={val6 => this.setState({ val6 })}
                                    value={this.state.val6}
                                    style={[styles.txtinput, { width: '50%', marginLeft: 10 }]}
                                >
                                </TextInput>
                            </View>
                            <TouchableOpacity style={[styles.AllBtn, { marginTop: 30 }]} onPress={this.UserResetpassfunction}  >
                                <Text style={styles.btn_txt}>{I18n.t("verify")}</Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </SafeAreaView>
            </View>
        );

    }
}