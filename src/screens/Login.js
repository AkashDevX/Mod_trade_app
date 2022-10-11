import { Alert, BackHandler, Keyboard, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { Component } from 'react';

import { APIUrl } from '../api/APIUrl';
import I18n from 'react-native-i18n';
import Icon from 'react-native-vector-icons/Ionicons';
import Loader from './Loader';
import { localstor } from './LocalStore';
import styles from '../styles/Styles';

export default class Login extends Component {
  constructor(props) {
    super(props)
    this.state = {
      UserEmail: '',
      UserPassword: '',
      auth_token: '',
      pwShow: true,
      isLoading: true,
      Lang: null,
      iconStyle: "ios-eye-off"
    }
  }

  saveLang(Sellang) {
    localstor.saveItem('SelLang', Sellang);
  }

  receiveLang() {
    localstor.retrieveItem('SelLang').then((result) => {
      if (result !== null) {
        this.setState({ Lang: result, isLoading: false, });
      } else {
        this.setState({ Lang: 'en', isLoading: false });
      }
    });
  }

  componentWillMount() {
    BackHandler.addEventListener('hardwareBackPress', this.onBackPress);
  }

  componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.onBackPress);
  }

  onBackPress = () => {
    this.props.navigation.goBack();
    return true;
  }

  changePwShow() {
    this.setState(prevState => ({
      iconStyle: prevState.iconStyle === "ios-eye" ? "ios-eye-off" : "ios-eye",
      pwShow: !prevState.pwShow
    }));
  }

  focusNextField = nextField => {
    this.refs[nextField].focus();
  };

  saveEmail(UserMail) {
    localstor.saveItem('UserMail', UserMail);
  }
  savePassword(UserPw) {
    localstor.saveItem('UserPw', UserPw);
  }
  saveObject(userData) {
    localstor.saveItem('UserData', userData);
  }
  saveToken(userToken) {
    localstor.saveItem('userToken', userToken);
  }

  componentDidMount() {
    this.receiveLang();
  }

  UserLoginFunction = () => {
    const { UserEmail } = this.state;
    const { UserPassword } = this.state;
    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/login_api",
      {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: UserEmail,
          password: UserPassword
        })

      }).then((response) => response.json())
      .then((responseJson) => {
        if (responseJson.success === true) {
          this.setState({ auth_token: responseJson.token });
          this.saveObject(responseJson.data.user_id);
          this.saveToken(responseJson.token);
          this.saveEmail(this.state.UserEmail);
          this.savePassword(this.state.UserPassword);
          this.props.navigation.goBack();
          this.props.navigation.push('MainScreen');
          Alert.alert(responseJson.message);
          Keyboard.dismiss();
        }
        else {
          Alert.alert(responseJson.message);
          Keyboard.dismiss();
        }
      }).catch((error) => {
        console.error(error);
      });

  }

  render() {
    return (
      <View>
        <Loader isLoading={this.state.isLoading} />
        <SafeAreaView>
          <ScrollView keyboardShouldPersistTaps={'handled'} style={{ backgroundColor: 'transparent' }}>
            <View style={styles.mainScreenBox}>
              <Text style={styles.title}>{I18n.t("login")}</Text>
              <View>
                <Text style={styles.textitem}>{I18n.t("mob_nos")}</Text>
                <TextInput
                  ref={'email'}
                  returnKeyType='next'
                  keyboardType="numeric"
                  onSubmitEditing={() => this.focusNextField('pw')}
                  style={styles.txtinput}
                  onChangeText={UserEmail => this.setState({ UserEmail })}
                  placeholder="07XXXXXXXX"
                  blurOnSubmit={false}
                  placeholderTextColor="#6F6E6E"
                  maxLength={10}>
                </TextInput>
              </View>
              <View>
                <Text style={styles.textitem}>{I18n.t("pw")}</Text>
                <View style={{ flexDirection: 'row' }}>
                  <TextInput
                    ref={'pw'}
                    style={styles.txtinput}
                    secureTextEntry={this.state.pwShow}
                    onChangeText={UserPassword => this.setState({ UserPassword })}
                    placeholder={I18n.t("pw")}
                    placeholderTextColor="#6F6E6E"
                    blurOnSubmit={false}
                    onSubmitEditing={this.UserLoginFunction}
                    maxLength={30}>
                  </TextInput>
                  <Icon style={styles.icon} name={this.state.iconStyle} onPress={() => this.changePwShow()}></Icon>
                </View>
              </View>
              <View>
              <Text style={[styles.textitem, { marginLeft: 5,marginBottom: 5, color: 'orange' }]}
               onPress={() => this.props.navigation.navigate('ForgotPassword')}> {I18n.t("forgt_pwd")}</Text>
              
              </View>
              <TouchableOpacity style={[styles.AllBtn, { marginTop: 0 }]} onPress={this.UserLoginFunction}>
                <Text style={styles.btn_txt}>{I18n.t("login")}</Text>
              </TouchableOpacity>
              <View style={styles.GoToRegPge}>
                <Text style={[styles.textitem,{marginTop:-15}]}>{I18n.t("if_no_acc")}</Text>
                <Text style={[styles.textitem, { marginLeft: -18,marginTop:-15, color: 'orange' }]} onPress={() => this.props.navigation.navigate('Register')}> {I18n.t("register")}</Text>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </View>
    );
  }
}
