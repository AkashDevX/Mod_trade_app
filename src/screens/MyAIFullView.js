import React, { Component } from "react";
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    Alert,
    Picker,
    Keyboard,
    BackHandler,
    ActivityIndicator,
    RefreshControl,
    StatusBar,
    ScrollView
} from "react-native";

import { localstor } from './LocalStore';
import { APIUrl } from '../api/APIUrl';

import moment from 'moment';
import DatePicker from "react-native-datepicker";

// import all basic components
import I18n, { getLanguages } from "react-native-i18n";
import Loader from './Loader';
import COLOR from "../styles/Color";
import styles from "../styles/Styles";

import { Rating, AirbnbRating } from "react-native-ratings";

class MyAIFullView extends Component {
    constructor(props) {
        super(props);
        this.state = {

            PickerHolder: {},
            Token: null,
            isLogin: false,
            isLoading: true,
            CowName: null,
            uniqueValue: 0,
            Lang: null,
            refreshing: false,
            BookID:'',
            Ser:'',
            book_status:'',
            Reason:""
        };
    }

    _onRefresh = () => {
        this.setState({ refreshing: true, isLoading: true });
        // fetchData().then(() => {

        //     this.setState({ refreshing: false });
        // });
        // this.getPickerElement();
        this.componentDidMount();
    }

    getPickerElement = () => {

      let myApiUrl = APIUrl.webserviceUrl + "/" + this.state.Lang + "/get_my_boooking/";

        if (this.state.Token !== null) {

          fetch(myApiUrl + this.state.BookID, {
                method: "POST",
                headers: {
                    Authorization: "Bearer" + " " + this.state.Token,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
               
            })
            .then((response) => response.json())
                .then((responseJson) => {
                 //console.log(responseJson);

                  this.setState({ isLoading: false, PickerHolder: responseJson.data[0], refreshing: false, 
                  Ser: responseJson.data[0].role
                  });
                }).catch((error) => {
                    //Alert.alert("Alert", " please connect to internet");
                    console.error(error);
                }, 5000);
        }
        else {
            this.props.navigation.navigate('Login');
        }
    }



    receiveLang() {
        localstor.retrieveItem('SelLang').then((result) => {
            if (result !== null) {
                this.setState({ Lang: result });
                I18n.locale = result;
                this.saveLang(result);
                //alert(" UserId: " + this.state.UserId);
            } else {
                this.setState({ Lang: 'en' });
                //alert("Not saved");
            }
        });
    }

    saveLang(Sellang) {
        localstor.saveItem('SelLang', Sellang);
    }

    receiveBook_ID() {

      localstor.retrieveItem('Book_ID').then((result) => {

            if (result !== null) {
                this.setState({ BookID: result });
                //console.log(this.state.Token+"test");
            } else {
                //alert("Not saved");
            }
        });
    }

    componentDidMount() {

        const { navigation } = this.props;
        this.focusListener = navigation.addListener("didFocus", () => {
            this.setState(({ uniqueValue }) => ({
                uniqueValue: uniqueValue + 1
            }));
            this.setState({isLoading:true});
            this.ShowAlertWithDelay();
            this.receiveLang();
            this.receiveToken();
            this.receiveBook_ID();
        });
    }

    componentWillMount() {
        BackHandler.addEventListener('hardwareBackPress', this.onBackPress);
    }

    componentWillUnmount() {
        this.focusListener.remove();
        BackHandler.removeEventListener('hardwareBackPress', this.onBackPress);
    }

    onBackPress = () => {

        // this.props.navigation.push('MainScreen');
        this.props.navigation.goBack();
        return true;
    }

    receiveToken() {

        localstor.retrieveItem('userToken').then((result) => {

            if (result !== null) {
                this.setState({ isLogin: true, Token: result });
            } else {
                this.setState({ Token: null });
            }
        });
    }

    focusNextField = nextField => {
        this.refs[nextField].focus();
    };

    ShowAlertWithDelay = () => {
        setTimeout(() => {
            this.getPickerElement();
            // this.setState({ isLoading: false });
        }, 2000);
    };

  SubmitFunction = (Status) => {

    this.setState({ isLoading: true });
    const { Reason } = this.state;
    let myApiUrl_1 = APIUrl.webserviceUrl + "/" + this.state.Lang + "/booking_response/";

    fetch(myApiUrl_1 + this.state.BookID, {
      method: "PUT",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        response: Status,
        reason: Reason
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (
          responseJson.success == true
        ) {
          this.setState({
            isLoading: false
          });

          Alert.alert(responseJson.message);
          this.props.navigation.goBack();
          // this.props.navigation.push('Search_AI');
          this.props.navigation.push("MainScreen");
          Keyboard.dismiss();
        } else {
          this.setState({
            isLoading: false
          });
          
          if(responseJson.message == "The given data was invalid."){
            if (responseJson.errors.response) {
            Alert.alert(
              responseJson.errors.response.toString()
            );
          } else if (responseJson.errors.reason) {
            Alert.alert(
              responseJson.errors.reason.toString()
            );
          } 
        }
          else if (responseJson.message == "AI Technican not allowed to make response."){
            Alert.alert(
              responseJson.message
            );
        }
          
        }
      })
      .catch(error => {
        console.error(error);
      });
  };
    
    render() {

        return (
            <SafeAreaView>
                <Loader isLoading={this.state.isLoading} />
                <ScrollView
                    keyboardShouldPersistTaps={'handled'}
                // refreshControl={
                //     <RefreshControl
                //         // title="Pull to refresh"
                //         // tintColor="#fff"
                //         // titleColor="#fff"
                //         colors={["#ff9900","#f7cc3e", "#f1a100"]}
                //         progressBackgroundColor='white'
                //         refreshing={this.state.refreshing}
                //         onRefresh={this._onRefresh}
                //     />
                // }
                >
                
                <View style={styles.mainScreenBox}>
                {this.state.Ser == "AI" ? <Text style={styles.title}>{I18n.t("ai_conf")}</Text>
                  : <Text style={styles.title}>{I18n.t("ai_canc")}</Text>
                  }

                  <View style={styles.bodyContent}>

                    <View style={styles.cardcontiner}>
                      <View style={{ width: "50%" }}>
                      <Text style={styles.description}>
                        {I18n.t("book_no")}
                      </Text>
                      <Text style={styles.description}>
                        {I18n.t("ai_tec")}
                      </Text>
                      <Text style={styles.description}>
                        {I18n.t("farmer")}
                      </Text>
                      <Text style={styles.description}>
                        {I18n.t("name_cow")}
                      </Text>
                      <Text style={styles.description}>
                        {I18n.t("repe_time")}
                      </Text>
                      <Text style={styles.description}>
                        {I18n.t("first_date")}
                      </Text>
                      <Text style={styles.description}>
                        {I18n.t("cal_date")}
                      </Text>
                      <Text style={styles.description}>
                        {I18n.t("pre_")}
                      </Text>
                        <Text style={styles.description}>
                        {I18n.t("age_year")}
                        </Text>
                        <Text style={styles.description}>
                        {I18n.t("req_time")}
                        </Text>
                      </View>
                      
                      <View style={{ width: "50%" }}>
                      <Text
                        style={styles.description}
                        value={this.state.PickerHolder.booking_no}
                      >
                      {": "} {this.state.PickerHolder.booking_no}
                      </Text>
                      <Text
                        style={styles.description}
                        value={this.state.PickerHolder.ai_regno}
                      >
                      {": "} {this.state.PickerHolder.ai_user_name}
                      </Text>
                      <Text
                        style={styles.description}
                        value={this.state.PickerHolder.farmer_regno}
                      >
                      {": "} {this.state.PickerHolder.farmer_name}
                      </Text>
                      <Text
                        style={styles.description}
                        value={this.state.PickerHolder.cattle_id}
                      >
                      {": "} {this.state.PickerHolder.cattle_name}
                      </Text>
                      <Text
                        style={styles.description}
                        value={this.state.PickerHolder.ai_times_repeated}
                      >
                      {": "} {this.state.PickerHolder.ai_times_repeated}
                      </Text>
                      <Text
                        style={styles.description}
                        value={this.state.PickerHolder.first_heat_call}
                      >
                      {": "} {this.state.PickerHolder.first_heat_call}
                      </Text>
                      <Text
                        style={styles.description}
                        value={this.state.PickerHolder.last_calving_date}
                      >
                      {": "} {this.state.PickerHolder.last_calving_date}
                      </Text>
                      <Text
                        style={styles.description}
                        value={this.state.PickerHolder.preferred_semen}
                      >
                      {": "} {this.state.PickerHolder.semen_desc}
                      </Text>
                      <Text
                        style={styles.description}
                        value={this.state.PickerHolder.age}
                      >
                      {": "} {this.state.PickerHolder.age}
                      </Text>
                      <Text
                        style={styles.description}
                        value={this.state.PickerHolder.required_at}
                      >
                      {": "} {this.state.PickerHolder.required_at}
                      </Text>
                      </View>
                    </View>
                  </View>

                <View>
                  <Text style={styles.textitem}>{I18n.t("reason")} *</Text>
                  <TextInput
                    multiline={true}
                    placeholder={I18n.t("reason")}
                    blurOnSubmit={false}
                    onChangeText={Reason => this.setState({ Reason })}
                    placeholderTextColor="#6F6E6E"
                    style={[styles.txtinput, { height: 100 }]}
                    value={this.state.Reason}
                  ></TextInput>
                </View>

                {this.state.Ser == "AI" ? (
                        <View>
                            <TouchableOpacity
                              style={styles.AllBtn}
                              onPress={() => this.SubmitFunction('C')}
                            >
                              <Text style={styles.btn_txt}>{I18n.t("ai_conf_txt")}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                              style={[styles.AllBtn, { marginTop: '-1%' }]}
                              onPress={() => this.SubmitFunction('R')}
                            >
                              <Text style={styles.btn_txt}>{I18n.t("ai_rej_txt")}</Text>
                            </TouchableOpacity>
                        </View> ):
                        <View>
                            <TouchableOpacity
                              style={styles.AllBtn}
                              onPress={() => this.SubmitFunction('R')}
                            >
                              <Text style={styles.btn_txt}>{I18n.t("cancel")}</Text>
                            </TouchableOpacity>
                        </View>}

                    </View>

                </ScrollView>
            </SafeAreaView>
        );
    }
}

export default MyAIFullView;