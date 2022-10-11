import { Alert, BackHandler, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { Component } from 'react';

import { APIUrl } from '../api/APIUrl';
// import all basic components
import I18n from 'react-native-i18n';
import Loader from './Loader';
import RadioForm from 'react-native-simple-radio-button';
import { Rating } from "react-native-ratings";
import { localstor } from './LocalStore';
//import react in our code.
//This is an example code for NavigationDrawer//
import moment from 'moment';
import styles from '../styles/Styles';

var radio_props = [
  { label: 'Yes', value: 1 },
  { label: 'No', value: 0 }
];


export default class AdvDiscon extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Token: null,
      AdID: null,
      Lang: null,
      isLogin: false,
      isLoading: true,
      uniqueValue: 0,
      duration: "0",
      cr_date: "",
      ex_date: "",
      PickerHolder2: {
        ad_duration: [{ id: "", value: "Select" }],
        gender: [{ id: "", value: "Select" }],
        parenting_state: [{ id: "", value: "Select" }],
        breed_type: [{ id: "", value: "Select" }]
      },
      PickerHolder: "",
      dur_pre: "",
      imp: "",
      ex_n: "",
      value: 1,
      rat: 0,
      Comments: '',
      // correctDate :moment(this.state.date_, 'YYYY-MM-DDTHH: mm: ss').format('YYYY-MM-DD HH:mm'),
      correctDate: moment(new Date()).format(
        "YYYY-MM-DD hh:mm:ss"
      )
    };
  }

  ShowAlertWithDelay = () => {
    setTimeout(() => {
      // this.getUserDetails();
      //  this.getAdDetails();
      this.setState({ isLoading: false });
      // console.log("show");
    }, 1000);
  };

  saveLang(Sellang) {
    localstor.saveItem("SelLang", Sellang);
  }

  receiveLang() {
    localstor.retrieveItem("SelLang").then(result => {
      if (result !== null) {
        this.setState({ Lang: result });
        I18n.locale = result;
        this.saveLang(result);
      } else {
        this.setState({ Lang: "en" });
      }
    });
  }

  //  getAdDetails = () => {
  //    this.setState({ isLoading: false });

  //    fetch(
  //      APIUrl.webserviceUrl +
  //        "/" +
  //        this.state.Lang +
  //        "/showtodiscontinue/" +
  //        this.state.AdID,
  //      {
  //        headers: {
  //          Authorization: "Bearer" + " " + this.state.Token,
  //          Accept: "application/json",
  //          "Content-Type": "application/json"
  //        }
  //      }
  //    )
  //      .then(response => response.json())
  //      .then(responseJson => {
  //        this.setState({
  //          //  isLoading: false,
  //          PickerHolder: responseJson.data
  //          // cr_date: responseJson.data.date_of_advert,
  //          // ex_date: responseJson.data.expires_on,
  //          // dur_pre: responseJson.data.advert_duration,
  //          // imp: responseJson.data.impressions
  //        });
  //        console.log(responseJson.data);
  //      })
  //      .catch(error => {
  //        //   Alert.alert(
  //        //     "No Internet Connection",
  //        //     " please connect Internet"
  //        //   );
  //        console.error(error);
  //      }, 2000);
  //  };

  DisFunction = () => {

    this.setState({ isLoading: true });

    const { AdID } = this.state;
    const { value } = this.state;
    const { rat } = this.state;
    const { Comments } = this.state;

    fetch(
      APIUrl.webserviceUrl +
      "/" +
      this.state.Lang +
      "/discontinuenrate",
      {
        method: "POST",
        headers: {
          Authorization: "Bearer" + " " + this.state.Token,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          advert_id: AdID,
          made_atransaction: value,
          seller_rating: rat,
          seller_comments: Comments
        })
      }
    )
      .then(response => response.json())
      .then(responseJson => {
        console.log(responseJson);
        if (responseJson.success == true) {
          this.setState({
            isLoading: false
          });

          Alert.alert(responseJson.message);
          this.props.navigation.goBack();
          this.props.navigation.push("MyAd");
          // this.props.navigation.push("MainScreen");
          // Keyboard.dismiss();
        } else {
          this.setState({
            isLoading: false
          });
          Alert.alert(

            responseJson.message
          );
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  componentDidMount() {

    const { navigation } = this.props;

    this.focusListener = navigation.addListener(
      "didFocus",
      () => {
        this.setState(({ uniqueValue }) => ({
          uniqueValue: uniqueValue + 1
        }));
        this.setState({ isLoading: true });
        this.ShowAlertWithDelay();
        this.receiveID_adv();
        this.receiveToken();
        this.receiveLang();
      });
  }

  componentWillMount() {
    BackHandler.addEventListener(
      "hardwareBackPress",
      this.onBackPress
    );
  }

  onBackPress = () => {
    this.props.navigation.goBack();
    // this.props.navigation.push('MainScreen')
    return true;
  };

  componentWillUnmount() {
    this.focusListener.remove();
    BackHandler.removeEventListener(
      "hardwareBackPress",
      this.onBackPress
    );
  }

  receiveToken() {
    localstor.retrieveItem("userNewToken").then(result => {
      if (result !== null) {
        this.setState({ isLogin: true, Token: result });
      } else {
        this.setState({ Token: null });
      }
    });
  }

  receiveID_adv() {
    localstor.retrieveItem("ID_adv").then(result => {
      if (result !== null) {
        this.setState({ AdID: result });
        //console.log(this.state.Token+"test");
      } else {
        //alert("Not saved");
      }
    });
  }

  ratingCompleted = (rating) => {
    this.setState({ rat: rating });
    console.log("Rating is: " + rating);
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

    const { cr_date, ex_date } = this.state;
    const cr = moment(cr_date).format("YYYY-MM-DD");
    const ex_n = moment(ex_date)
      .add(this.state.duration, "months")
      .format("YYYY-MM-DD");
    const keyboardVerticalOffset = Platform.OS === 'ios' ? 90 : 0

    return (
      <SafeAreaView>
        <Loader isLoading={this.state.isLoading} />
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : null}
          keyboardVerticalOffset={keyboardVerticalOffset}>
          <ScrollView>
            <View style={styles.mainScreenBox}>
              <Text style={styles.title}>{I18n.t("dis_adv")}</Text>

              <View
                style={{ flexDirection: "column", paddingTop: "2%" }}
              >
                <Text style={styles.textitem}>
                  {I18n.t("bus_tran")}
                </Text>

                <RadioForm
                  style={styles.radio_btn}
                  radio_props={radio_props}
                  labelStyle={{
                    marginLeft: "2%",
                    marginRight: "10%"
                  }}
                  initial={0}
                  buttonColor={
                    this.state.switched ? "#673AB7" : "#f1a100"
                  }
                  selectedButtonColor={
                    this.state.switched ? "#673AB7" : "#f1a100"
                  }
                  formHorizontal={true}
                  onPress={value => {
                    this.setState({ value: value });
                  }}
                />
              </View>

              <View style={{ flexDirection: "column", paddingTop: "2%" }}>

                <Text style={[styles.textitem, { marginTop: '5%' }]}>
                  {I18n.t("rating")}
                </Text>

                <Rating
                  type="custom"
                  showRating
                  startingValue={0}
                  imageSize={40}
                  onFinishRating={this.ratingCompleted}
                  style={{ paddingVertical: "2%", marginLeft: '-5%' }}
                  ratingColor="#f1a100"
                  ratingBackgroundColor="#c8c7c8"
                />
              </View>


              <View>
                <Text style={styles.textitem}>{I18n.t("comments")} </Text>
                <TextInput
                  multiline={true}
                  placeholder={I18n.t("comments")}
                  blurOnSubmit={false}
                  onChangeText={Comments => this.setState({ Comments })}
                  placeholderTextColor="#6F6E6E"
                  style={[styles.txtinput, { height: 100 }]}
                  value={this.state.Comments}
                ></TextInput>
              </View>


              <TouchableOpacity
                style={styles.AllBtn}
                onPress={this.DisFunction}
              >
                <Text style={styles.btn_txt}>
                  {I18n.t("submit_btn")}
                </Text>
              </TouchableOpacity>

              {/* <Text>AdID {this.state.AdID}</Text>
                           <Text>value tr {this.state.value}</Text>
                           <Text>value rat {this.state.rat}</Text>
                           <Text>comt {this.state.Comments}</Text> */}
              {/* <Text>Hi</Text>
                    <Text>{this.state.AdID}</Text>
                    <Text>{this.state.date}</Text>
                    <Text>{this.state.correctDate}</Text>
                    <Text>create {cr}</Text>
                    <Text>exp {ex}</Text>
                    <Text>extend {this.state.duration}</Text>
                    <Text>new exp {ex_n}</Text> */}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
    // }
  }
}