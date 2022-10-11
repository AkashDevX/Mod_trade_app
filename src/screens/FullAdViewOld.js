//This is an example code for NavigationDrawer//
import React, { Component } from 'react';
//import react in our code.
import {
  StyleSheet,
  View,
  Text,
  Alert,
  TouchableOpacity,
  Image,
  YellowBox,
  FlatList,
  BackHandler,
  AsyncStorage,
  ActivityIndicator,
  SafeAreaView,
  ScrollView
} from 'react-native';

import { localstor } from './LocalStore';
// import all basic components
import I18n, { getLanguages } from 'react-native-i18n'

import COLOR from '../styles/Color';
import styles from '../styles/Styles';
import Loader from './Loader';


export default class FullAdView extends Component {

  constructor(props) {
    super(props);
    this.state = {
      Token: null,
      AdID: null,
      isLogin: false,
      isLoading: true,
      uniqueValue: 0
    };
    YellowBox.ignoreWarnings([
      'Warning: componentWillMount is deprecated',
      'Warning: componentWillReceiveProps is deprecated',
    ]);

  }

  ShowAlertWithDelay = () => {

    setTimeout(() => {
      // this.getUserDetails();
      this.getAdDetails();
      // this.setState({ isLoading: false });
      // console.log("show");
      console.log(this.state.AdID + " AdID - 01*");

    }, 1000);

  }

  getAdDetails = () => {
    this.setState({ isLoading: false });
    console.log(this.state.AdID + " AdID - 01**");
  }

  componentDidMount() {

    this.ShowAlertWithDelay();
    this.receiveID_ad();
    this.receiveToken();
    console.log(this.state.AdID + " AdID - 01");
    const { navigation } = this.props;


    this.focusListener = navigation.addListener('didFocus', () => {
      this.setState(({ uniqueValue }) => ({
        uniqueValue: uniqueValue + 1
      }));
    });
  }

  componentWillMount() {
    BackHandler.addEventListener('hardwareBackPress', this.onBackPress);
  }

  onBackPress = () => {

    this.props.navigation.goBack();
    this.props.navigation.push('MainScreen')
    return true;
  }

  componentWillUnmount() {
    this.focusListener.remove();
    BackHandler.removeEventListener('hardwareBackPress', this.onBackPress);
  }

  receiveToken() {

    localstor.retrieveItem('userNewToken').then((result) => {

      if (result !== null) {
        this.setState({ isLogin: true, Token: result });
      } else {
        this.setState({ Token: null });
      }
    });
  }

  receiveID_ad() {

    localstor.retrieveItem('ID_ad').then((result) => {

      if (result !== null) {
        this.setState({ AdID: result });
        //console.log(this.state.Token+"test");
      } else {
        //alert("Not saved");
      }
    });
  }

  render() {

    // let Total = this.props.navigation.state.params.TotalJson;
    // console.log(this.state.AdID + " AdID - 02");
    // if (this.state.isLoading) {
    //   return (
    //     <View style={styles.loader}>
    //       <ActivityIndicator size="large" color="orange" />
    //     </View>
    //   )
    // }
    // else{
    //     if (this.state.isLogin == false) {
    //       this.props.navigation.goBack();
    //       this.props.navigation.push('Login');
    //     }


    return (
      <SafeAreaView>
        <Loader isLoading={this.state.isLoading} />
        <ScrollView>
          <Text>Hi</Text>
        </ScrollView>
      </SafeAreaView>
    );
    // }    

  }
}