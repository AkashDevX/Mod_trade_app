import { Alert, BackHandler, Dimensions, Image, Keyboard, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View, YellowBox } from 'react-native';
//import react in our code.
//This is an example code for NavigationDrawer//
import React, { Component } from 'react';

import { APIUrl } from '../api/APIUrl';
// import all basic components
import I18n from 'react-native-i18n';
import Icon from 'react-native-vector-icons/Ionicons';
import Loader from './Loader';
import NumberFormat from "react-number-format";
import RNPickerSelect from 'react-native-picker-select';
import { localstor } from './LocalStore';
import { pickerSelectStyles } from '../styles/SharedStyles';
import styles from '../styles/Styles';

const { width, height } = Dimensions.get("window");
const ASPECT_RATIO = width / height;
// const pinColor = "wheat";


export default class FullAdView extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Token: null,
      isLogin: false,
      isLoading: true,
      uniqueValue: 0,
      view_edit: false,
      Id: '',
      Row: '',
      Row_item: '',
      Type: '',
      Seq: '',
      Price: '',
      Status: '',
      Bal: '',
      Status_Lab: '',
      Main_type: '',
      Lang: null,
      key: null
    };

    YellowBox.ignoreWarnings([
      "Warning: componentWillMount is deprecated",
      "Warning: componentWillReceiveProps is deprecated"
    ]);
  }

  ShowAlertWithDelay = () => {
    setTimeout(() => {
      //  this.getPickerElement();
      this.setState({ isLoading: false });
    }, 500);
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

  componentDidMount() {

    const { navigation } = this.props;

    this.focusListener = navigation.addListener(
      "didFocus",
      () => {
        this.setState(({ uniqueValue }) => ({
          uniqueValue: uniqueValue + 1
        }));
        //    this.setState({isLoading:true});
        this.ShowAlertWithDelay();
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

  toggle(Main_, Id_, row_, type_, seq_, price_, status_, bal_, status_lab, row_e, price_e, bal_e, row_f, price_f, bal_f, row_s, price_s, bal_s, row_s_i, key) {

    if (this.state.view_edit == false) {

      if (Main_ == 'CATL') {
        this.setState({
          view_edit: true,
          Main_type: Main_,
          Id: Id_,
          Row: row_,
          Type: type_,
          Seq: seq_,
          Price: parseFloat(price_),
          Status: status_,
          Bal: bal_,
          Status_Lab: status_lab,
          key: key
        });
      }
      else if (Main_ == 'EQU') {
        this.setState({
          view_edit: true,
          Main_type: Main_,
          Id: Id_,
          Row: row_e,
          Type: type_,
          Seq: seq_,
          Price: parseFloat(price_e),
          Status: status_,
          Bal: bal_e,
          Status_Lab: status_lab,
          key: key
        });
      }
      else if (Main_ == 'FEED_FOD') {
        this.setState({
          view_edit: true,
          Main_type: Main_,
          Id: Id_,
          Row: row_f,
          Type: type_,
          Seq: seq_,
          Price: parseFloat(price_f),
          Status: status_,
          Bal: bal_f,
          Status_Lab: status_lab,
          key: key
        });
      }
      else if (Main_ == 'FEED_SIL') {
        this.setState({
          view_edit: true,
          Main_type: Main_,
          Id: Id_,
          Row: row_s,
          Row_item: row_s_i,
          Type: type_,
          Seq: seq_,
          Price: parseFloat(price_s),
          Status: status_,
          Bal: bal_s,
          Status_Lab: status_lab,
          key: key
        });
      }

    }
    else {
      this.setState({ view_edit: false });
    }
  }

  UpdateMyAdv = () => {

    const { Main_type } = this.state;
    const { Id } = this.state;
    const { Row } = this.state;
    const { Type } = this.state;
    const { Seq } = this.state;
    const { Price } = this.state;
    const { Status } = this.state;
    const { Bal } = this.state;
    const { Row_item } = this.state;

    if (Main_type == 'CATL') {

      let myApiUrl = APIUrl.webserviceUrl + "/" + this.state.Lang + "/update_catlbreed/tag";
      let myBody = JSON.stringify({

        advert_id: Id,
        cattle_row: Row,
        advert_type: Type,
        breed_details: {
          seq_no: Seq,
          price_per: Price,
          sold_status: Status,
          available_bal: Bal,
        }
      });
      this.UpdateAfter(myApiUrl, myBody);
    }
    else if (Main_type == 'EQU') {

      let myApiUrl = APIUrl.webserviceUrl + "/" + this.state.Lang + "/update_equip_cate/tag";
      let myBody = JSON.stringify({

        advert_id: Id,
        equipment_row: Row,
        advert_type: Type,
        category_details: {
          category_seq: Seq,
          equip_price: Price,
          sold_status: Status,
          available_bal: Bal,
        }
      });

      this.UpdateAfter(myApiUrl, myBody);
    }

    else if (Main_type == 'FEED_FOD') {

      let myApiUrl = APIUrl.webserviceUrl + "/" + this.state.Lang + "/update_foddsale/tag";
      let myBody = JSON.stringify({

        prodsvc_id: Main_type,
        advert_id: Id,
        sale_row_no: Row,
        advert_type: Type,
        feed_details: {
          seq_no: Seq,
          price_per_kg: Price,
          sold_status: Status,
          avil_bal: Bal,
        }
      });

      this.UpdateAfter(myApiUrl, myBody);
    }

    else if (Main_type == 'FEED_SIL') {

      let myApiUrl = APIUrl.webserviceUrl + "/" + this.state.Lang + "/update_aprvsilage_saleadv";
      let myBody = JSON.stringify({

        prodsvc_id: Main_type,
        advert_id: Id,
        sale_row_no: Row,
        feed_details: {
          seq_no: Seq,
          sold_status: Status,
          packaging: [
            {
              feed_row_no: Row_item,
              price_per_kg: Price,
              avail_bal: Bal,
            }
          ]
        }
      });

      this.UpdateAfter(myApiUrl, myBody);
    }

  };

  UpdateAfter = (myApiUrl_, myBody_) => {
    setTimeout(() => {
      fetch(myApiUrl_, {
        method: "PUT",
        headers: {
          Authorization: "Bearer" + " " + this.state.Token,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: myBody_
      })
        .then(response => response.json())
        .then(responseJson => {
          if (responseJson.success == true) {
            Alert.alert(responseJson.message);
            this.props.navigation.goBack();
            Keyboard.dismiss();
          } else {
            Alert.alert(responseJson.message);
          }
        })
        .catch(error => {
          console.error(error);
        });


    }, 100);
  };


  AdEdit = () => {
    return (
      <View>
        <View style={{ flexDirection: "row" }}>
          <Text style={[styles.textitem, { width: "50%" }]}>
            {I18n.t("price_per_animal")}
          </Text>
          <Text style={[styles.textitem, { width: "50%" }]}>
            {I18n.t("avi_bal")}
          </Text>
        </View>
        <View style={{ flexDirection: "row" }}>
          <NumberFormat
            value={this.state.Price}
            displayType={"text"}
            thousandSeparator={true}
            decimalSeparator={"."}
            // prefix={"Rs."}
            renderText={value => (
              <TextInput
                placeholder={I18n.t("price_per_animal")}
                returnKeyType="next"
                onChangeText={Price => this.setState({ Price })}
                value={value}
                placeholderTextColor="#6F6E6E"
                maxLength={13}
                style={[styles.txtinput, { width: "50%", marginRight: 5 }]}
                keyboardType="numeric"
              />
            )}
          />
          <TextInput
            returnKeyType="next"
            placeholder={I18n.t("avi_bal")}
            keyboardType="numeric"
            onChangeText={Bal => this.setState({ Bal })}
            placeholderTextColor="#6F6E6E"
            maxLength={10}
            value={this.state.Bal}
            style={[styles.txtinput, { width: "50%", marginLeft: 5 }]}
          ></TextInput>
        </View>

        <View style={{ flexDirection: "row" }}>
          <Text style={[styles.textitem, { width: "50%" }]}>
            {I18n.t("avi_status")}
          </Text>
          {/* <Text style={[styles.textitem, { width: "50%" }]}>
                                    {I18n.t("avi_bal")}
                                </Text> */}
        </View>

        <View style={{ flexDirection: "row" }}>
          <View
            style={[
              styles.picker_Style,
              { width: "50%", marginRight: 5 }
            ]}
          >
            <RNPickerSelect
              placeholder={{}}
              items={[
                { label: I18n.t("avi"), value: 'A' },
                { label: I18n.t("sold"), value: 'S' },
              ]}
              onValueChange={(value) =>
                this.setState({ Status: value })
              }
              value={this.state.Status}
              ref={(el) => {
                this.statusPicker = el;
              }}
              InputAccessoryView={this.InputAccessoryView}
              useNativeAndroidPickerStyle={true}
              Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
              style={{ ...pickerSelectStyles }}
            />
          </View>
          {/* <TextInput
                                    placeholder={I18n.t("title")}
                                    placeholderTextColor="#6F6E6E"
                                    onChangeText={Ad_Title => this.setState({ Ad_Title })}
                                    value={this.state.Ad_Title}
                                    style={[styles.txtinput, { width: "50%", marginLeft: 5 }]}
                                    ></TextInput> */}
        </View>

        <TouchableOpacity
          style={styles.AllBtn}
          onPress={this.UpdateMyAdv}
        >
          <Text style={styles.btn_txt}>{I18n.t("update")}</Text>
        </TouchableOpacity>
      </View>
    )
  }

  render() {
    const keyboardVerticalOffset = Platform.OS === 'ios' ? 90 : 0
    let Total = this.props.navigation.state.params.TotalJson;
    //   if (this.state.isLoading) {
    //     return (
    //       <View style={styles.loader}>
    //         <ActivityIndicator size="large" color="orange" />
    //       </View>
    //     )
    //   }
    // else{
    //     if (this.state.isLogin == false) {
    //       this.props.navigation.goBack();
    //       this.props.navigation.push('Login');
    //     }

    return (
      <SafeAreaView>
        <Loader isLoading={this.state.isLoading} />
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : null}
          keyboardVerticalOffset={keyboardVerticalOffset}>
          <ScrollView style={{ flexDirection: "column" }}>
            {/* {Total[0].details.map((item1, key) => ( */}
            <View>
              <View>
                <Text
                  style={[
                    styles.title
                    // { alignSelf: "center" }
                  ]}
                >
                  {Total[0].title}
                </Text>
                <View style={styles.AdView}>
                  <View
                    style={styles.cardView}
                    underlayColor="white"
                  >
                    <View style={styles.cardcontiner}>
                      {/* <View style={[styles.ImageContainerView, { width:'20%' }]}> */}
                      {/* {(Total[0].advert_type == "SELLER" && Total[0].prodsvc_id == "CATL") ? 
                      //  <Image
                      //                     style={[styles.ImageContainerView, { width:'100%' }]}
                      //                     source={{ uri:Total[0].details[0].image_path}}
                      //                     />
                       <Image
                                          style={[styles.ImageContainerView, { width:'100%' }]}
                                          source={{ uri:Total[0].image_path}}
                                          />
                      : null} */}
                      <View style={[{ width: "30%" }]}>
                        {Total[0].advert_type == "SELLER" &&
                          Total[0].prodsvc_id == "CATL" ? (
                            <Image
                              source={require("../assets/cattle_ad.png")}
                            />
                          ) : null}
                        {Total[0].advert_type == "BUYER" &&
                          Total[0].prodsvc_id == "CATL" ? (
                            <Image
                              source={require("../assets/cattle_ad.png")}
                            />
                          ) : null}
                        {Total[0].advert_type == "SELLER" &&
                          Total[0].prodsvc_id == "FEED_FOD" ? (
                            <Image
                              source={require("../assets/fodder_ad.png")}
                            />
                          ) : null}
                        {Total[0].advert_type == "BUYER" &&
                          Total[0].prodsvc_id == "FEED_FOD" ? (
                            <Image
                              source={require("../assets/fodder_ad.png")}
                            />
                          ) : null}
                        {Total[0].advert_type == "SELLER" &&
                          Total[0].prodsvc_id == "FEED_SIL" ? (
                            <Image
                              source={require("../assets/silage_ad.png")}
                            />
                          ) : null}
                        {Total[0].advert_type == "BUYER" &&
                          Total[0].prodsvc_id == "FEED_SIL" ? (
                            <Image
                              source={require("../assets/silage_ad.png")}
                            />
                          ) : null}
                        {Total[0].advert_type == "SELLER" &&
                          Total[0].prodsvc_id == "EQU" ? (
                            <Image
                              source={require("../assets/equ_ad.png")}
                            />
                          ) : null}
                        {Total[0].advert_type == "BUYER" &&
                          Total[0].prodsvc_id == "EQU" ? (
                            <Image
                              source={require("../assets/equ_ad.png")}
                            />
                          ) : null}
                        {Total[0].prodsvc_id == "SERV_AI" ? (
                          <Image
                            source={require("../assets/ai_ad.png")}
                          />
                        ) : null}
                      </View>
                      <View style={{ width: "35%" }}>
                        <Text style={styles.buttonText1}>

                          {I18n.t("ad_id")}
                        </Text>
                        <Text style={styles.buttonText1}>

                          {I18n.t("dis_name")}
                        </Text>
                        {/* <Text style={styles.buttonText1}>
                                     
                                     {I18n.t("impressions")}
                                   </Text> */}
                        <Text style={styles.buttonText1}>

                          {I18n.t("ex_date")}
                        </Text>
                        {/* <Text style={styles.buttonText1}>
                                     
                                     {I18n.t("avi_bal")}
                                   </Text> */}
                        {/* {Total[0].advert_type == "SELLER" &&
                                   Total[0].prodsvc_id == "FEED_FOD" ? (
                                     <Text style={styles.buttonText1}>
                                       
                                       {I18n.t("pri_per_kg")}
                                     </Text>
                                   ) : null} */}
                      </View>

                      <View style={{ width: "30%" }}>
                        <Text
                          style={styles.buttonText1}
                          value={Total[0].advert_id}
                        >
                          {" :  "}
                          {Total[0].advert_id}
                        </Text>
                        <Text
                          style={styles.buttonText1}
                          value={Total[0].dist_id}
                        >
                          {" :  "}
                          {Total[0].dist_des}
                        </Text>
                        {/* <Text
                                     style={styles.buttonText1}
                                     value={Total[0].impressions}
                                   >
                                     {" :  "}
                                     {Total[0].impressions}
                                   </Text> */}
                        {/* <Text
                                     style={styles.buttonText1}
                                     value={Total[0].bal_avail}
                                   >
                                     {" :  "}
                                     {Total[0].bal_avail}
                                   </Text> */}

                        {/* {Total[0].advert_type == "SELLER" &&
                                   Total[0].prodsvc_id == "FEED_FOD" ? (
                                     <Text
                                       style={styles.buttonText1}
                                       value={Total[0].price_perkg_atgate}
                                     >
                                       {" :  "}
                                       {Total[0].price_perkg_atgate}
                                     </Text>
                                   ) : null} */}
                        <Text
                          style={styles.buttonText1}
                          value={Total[0].expires_on}
                        >
                          {" :  "}
                          {Total[0].expires_on}
                        </Text>
                      </View>
                      
                    </View>
                    <View
                        style={{ width: "100%", marginTop: "3%" ,marginLeft : "20%"}}
                        >
                        {Total[0].available_status == "S" ? (
                          <Text style={styles.labal_sold}>
                            {Total[0].available_status_des}
                          </Text>
                        ) : null}
                        {Total[0].available_status == "A" ? (
                          <Text style={styles.labal_avi}>
                            {Total[0].available_status_des}
                          </Text>
                        ) : null}
                        {Total[0].available_status == "C" ? (
                          <Text style={styles.labal_sold}>
                            {Total[0].available_status_des}
                          </Text>
                        ) : null}
                        {Total[0].available_status == "O" ? (
                          <Text style={styles.labal_avi}>
                            {Total[0].available_status_des}
                          </Text>
                        ) : null}
                      </View>
                  </View>
                  

                  {Total[0].details.map((item1, key) => (
                    <View key={key} style={styles.AdViewSub} >
                      <View
                        style={styles.cardViewSub}
                        underlayColor="white"
                      >
                        <View style={styles.cardcontinerSub}>
                          {/* <View style={[styles.ImageContainerView, { width: '21%' ,marginLeft:'-5%'}]}>
                          {(Total[0].advert_type == "SELLER" && Total[0].prodsvc_id == "CATL") ?
                            //  <Image
                            //                     style={[styles.ImageContainerView, { width:'100%' }]}
                            //                     source={{ uri:Total[0].details[0].image_path}}
                            //                     />
                            <Image
                              style={[styles.ImageContainerView, { width: '100%' }]}
                              source={{ uri: Total[0].image_path }}
                            />
                            : null}
                          {(Total[0].advert_type == "BUYER" && Total[0].prodsvc_id == "CATL") ? <Image source={require('../assets/cattle_ad.png')} /> : null}
                          {(Total[0].advert_type == "SELLER" && Total[0].prodsvc_id == "FEED_FOD") ? <Image source={require('../assets/fodder_ad.png')} /> : null}
                          {(Total[0].advert_type == "BUYER" && Total[0].prodsvc_id == "FEED_FOD") ? <Image source={require('../assets/fodder_ad.png')} /> : null}
                          {(Total[0].advert_type == "SELLER" && Total[0].prodsvc_id == "FEED_SIL") ? <Image source={require('../assets/silage_ad.png')} /> : null}
                          {(Total[0].advert_type == "BUYER" && Total[0].prodsvc_id == "FEED_SIL") ? <Image source={require('../assets/silage_ad.png')} /> : null}
                          {(Total[0].advert_type == "SELLER" && Total[0].prodsvc_id == "EQU") ? <Image source={require('../assets/equ_ad.png')} /> : null}
                          {(Total[0].advert_type == "BUYER" && Total[0].prodsvc_id == "EQU") ? <Image source={require('../assets/equ_ad.png')} /> : null}
                          {(Total[0].prodsvc_id == "SERV_AI") ? <Image source={require('../assets/ai_ad.png')} /> : null}

                        </View> */}

                          <View style={{ width: "40%" }}>
                            {/* For Cattle , Fooder , Silage & Equipment */}
                            {/* {Total[0].prodsvc_id == "CATL" ||
                                       Total[0].prodsvc_id == "FEED_FOD" ||
                                       Total[0].prodsvc_id == "FEED_SIL" ||
                                       Total[0].prodsvc_id == "EQU" ? (
                                         <Text style={styles.buttonText}>
                                           
                                           {I18n.t("ad_id")}
                                         </Text>
                                       ) : null} */}

                            {/* For All Equipment */}
                            {Total[0].prodsvc_id == "EQU" ? (
                              <Text style={styles.buttonText}>

                                {I18n.t("eqp_card_id")}
                              </Text>
                            ) : null}
                            {Total[0].prodsvc_id == "EQU" ? (
                              <Text style={styles.buttonText}>

                                {I18n.t("qty")}
                              </Text>
                            ) : null}

                            {/* Only For Equipment Purch */}
                            {Total[0].advert_type == "BUYER" &&
                              Total[0].prodsvc_id == "EQU" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("comments")}
                                </Text>
                              ) : null}

                            {/* Only For Equipment Sale */}
                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "EQU" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("unit_pri")}
                                </Text>
                              ) : null}
                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "EQU" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("comments")}
                                </Text>
                              ) : null}

                            {/* For All Silage */}
                            {Total[0].prodsvc_id == "FEED_SIL" ? (
                              <Text style={styles.buttonText}>

                                {I18n.t("feed_type")}
                              </Text>
                            ) : null}
                            {Total[0].prodsvc_id == "FEED_SIL" ? (
                              <Text style={styles.buttonText}>

                                {I18n.t("qty_kg")}
                              </Text>
                            ) : null}
                            {Total[0].prodsvc_id == "FEED_SIL" ? (
                              <Text style={styles.buttonText}>

                                {I18n.t("packaging")}
                              </Text>
                            ) : null}

                            {/* Only For Silage Sale */}
                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "FEED_SIL" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("price")}
                                </Text>
                              ) : null}
                            {/* {Total[0].advert_type == "SELLER" &&
                                       Total[0].prodsvc_id == "FEED_SIL" ? (
                                         <Text style={styles.buttonText}>
                                           
                                           {I18n.t("no_of_units")}
                                         </Text>
                                       ) : null} */}
                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "FEED_SIL" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("comments")}
                                </Text>
                              ) : null}

                            {/* Only For Silage Purch */}
                            {Total[0].advert_type == "BUYER" &&
                              Total[0].prodsvc_id == "FEED_SIL" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("comments")}
                                </Text>
                              ) : null}

                            {/* For All Fooder */}
                            {Total[0].prodsvc_id == "FEED_FOD" ? (
                              <Text style={styles.buttonText}>

                                {I18n.t("feed_type")}
                              </Text>
                            ) : null}
                            {Total[0].prodsvc_id == "FEED_FOD" ? (
                              <Text style={styles.buttonText}>

                                {I18n.t("qty_kg")}
                              </Text>
                            ) : null}

                            {/* Only For Fooder Sale */}
                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "FEED_FOD" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("pri_per_kg")}
                                </Text>
                              ) : null}
                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "FEED_FOD" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("comments")}
                                </Text>
                              ) : null}

                            {/* Only For Fodder Purch */}
                            {Total[0].advert_type == "BUYER" &&
                              Total[0].prodsvc_id == "FEED_FOD" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("comments")}
                                </Text>
                              ) : null}

                            {/* For All Cattle */}
                            {/* {Total[0].prodsvc_id == "CATL" ? (<Text style={styles.buttonText}>  {I18n.t("breed_type")} : {item1.breed_type_des}</Text>) : null} */}
                            {Total[0].prodsvc_id == "CATL" ? (
                              <Text style={styles.buttonText}>

                                {I18n.t("breed_type")}
                              </Text>
                            ) : null}
                            {Total[0].prodsvc_id == "CATL" ? (
                              <Text style={styles.buttonText}>

                                {I18n.t("gender")}
                              </Text>
                            ) : null}
                            {Total[0].prodsvc_id == "CATL" ? (
                              <Text style={styles.buttonText}>

                                {I18n.t("avi_bal")}
                              </Text>
                            ) : null}

                            {/* Onle for the Cattle Sale */}
                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "CATL" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("status_parenting")}
                                </Text>
                              ) : null}
                            {/* {(Total[0].advert_type == "SELLER" && Total[0].prodsvc_id == "CATL") ? <Text style={styles.buttonText}>  {I18n.t("status_prglac")} </Text> : null} */}
                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "CATL" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("age")}
                                </Text>
                              ) : null}
                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "CATL" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("price_per_animal")}
                                </Text>
                              ) : null}

                            {/* Only forc Cattle Purch */}

                            {/* For All Cattle */}
                            {Total[0].prodsvc_id == "CATL" ? (
                              <Text style={styles.buttonText}>

                                {I18n.t("comments")}
                              </Text>
                            ) : null}
                          </View>

                          <View style={{ width: "30%" }}>
                            {/* {Total[0].prodsvc_id == "CATL" ||
                                       Total[0].prodsvc_id == "FEED_FOD" ||
                                       Total[0].prodsvc_id == "FEED_SIL" ||
                                       Total[0].prodsvc_id == "EQU" ? (
                                         <Text
                                           style={styles.buttonText}
                                           value={item1.advert_id}
                                         >
                                           
                                           {item1.advert_id}
                                         </Text>
                                       ) : null} */}

                            {Total[0].prodsvc_id == "EQU" ? (
                              <Text
                                style={styles.buttonText}
                                value={item1.equip_catid}
                              >
                                {" :  "}
                                {item1.equip_catid_des}
                              </Text>
                            ) : null}
                            {Total[0].prodsvc_id == "EQU" ? (
                              <Text
                                style={styles.buttonText}
                                value={item1.avail_bal}
                              >
                                {" :  "}
                                {parseFloat(item1.avail_bal)}
                              </Text>
                            ) : null}
                            {Total[0].advert_type == "BUYER" &&
                              Total[0].prodsvc_id == "EQU" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.equip_purch_comments}
                                >
                                  {" :  "}
                                  {item1.equip_purch_comments}
                                </Text>
                              ) : null}

                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "EQU" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.equip_price}
                                >
                                  {" :  "}
                                  {parseFloat(item1.equip_price)}
                                </Text>
                              ) : null}
                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "EQU" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.equip_purch_comments}
                                >
                                  {" :  "}
                                  {item1.equip_comments}
                                </Text>
                              ) : null}

                            {Total[0].prodsvc_id == "FEED_SIL" ? (
                              <Text
                                style={styles.buttonText}
                                value={item1.feed_type}
                              >
                                {" :  "}
                                {item1.feed_type_des}
                              </Text>
                            ) : null}
                            {Total[0].prodsvc_id == "FEED_SIL" ? (
                              <Text
                                style={styles.buttonText}
                                value={item1.available_bal}
                              >
                                {" :  "}
                                {parseFloat(item1.available_bal)}
                              </Text>
                            ) : null}
                            {Total[0].prodsvc_id == "FEED_SIL" ? (
                              <Text
                                style={styles.buttonText}
                                value={item1.packaging}
                              >
                                {" :  "}
                                {item1.packaging_des}
                              </Text>
                            ) : null}

                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "FEED_SIL" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.price_per_kg}
                                >
                                  {" :  "}
                                  {parseFloat(item1.price_per_kg)}
                                </Text>
                              ) : null}
                            {/* {Total[0].advert_type == "SELLER" &&
                                       Total[0].prodsvc_id == "FEED_SIL" ? (
                                         <Text
                                           style={styles.buttonText}
                                           value={item1.no_of_packs}
                                         >
                                           {" :  "}
                                           {item1.no_of_packs}
                                         </Text>
                                       ) : null} */}
                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "FEED_SIL" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.comments}
                                >
                                  {" :  "}
                                  {item1.comments}
                                </Text>
                              ) : null}

                            {Total[0].advert_type == "BUYER" &&
                              Total[0].prodsvc_id == "FEED_SIL" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.comments}
                                >
                                  {" :  "}
                                  {item1.comments}
                                </Text>
                              ) : null}

                            {Total[0].prodsvc_id == "FEED_FOD" ? (
                              <Text
                                style={styles.buttonText}
                                value={item1.feed_type}
                              >
                                {" :  "}
                                {item1.feed_type}
                              </Text>
                            ) : null}
                            {Total[0].prodsvc_id == "FEED_FOD" ? (
                              <Text
                                style={styles.buttonText}
                                value={item1.avail_bal}
                              >
                                {" :  "}
                                {parseFloat(item1.avail_bal)}
                              </Text>
                            ) : null}

                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "FEED_FOD" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.price_perkg}
                                >
                                  {" :  "}
                                  {parseFloat(item1.price_perkg)}
                                </Text>
                              ) : null}
                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "FEED_FOD" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.comments}
                                >
                                  {" :  "}
                                  {item1.comments}
                                </Text>
                              ) : null}

                            {Total[0].advert_type == "BUYER" &&
                              Total[0].prodsvc_id == "FEED_FOD" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.comments}
                                >
                                  {" :  "}
                                  {item1.comments}
                                </Text>
                              ) : null}

                            {Total[0].prodsvc_id == "CATL" ? (
                              <Text
                                style={styles.buttonText}
                                value={item1.breed_type}
                              >
                                {" :  "}
                                {item1.breed_type_des}
                              </Text>
                            ) : null}
                            {Total[0].prodsvc_id == "CATL" ? (
                              <Text
                                style={styles.buttonText}
                                value={item1.gender}
                              >
                                {" :  "}
                                {item1.gender_des}
                              </Text>
                            ) : null}
                            {Total[0].prodsvc_id == "CATL" ? (
                              <Text
                                style={styles.buttonText}
                                value={item1.available_bal}
                              >
                                {" :  "}
                                {item1.available_bal}
                              </Text>
                            ) : null}

                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "CATL" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.status_ofparenting}
                                >
                                  {" :  "}
                                  {item1.status_ofparenting_des}
                                </Text>
                              ) : null}
                            {/* {(Total[0].advert_type == "SELLER" && Total[0].prodsvc_id == "CATL") ? <Text style={styles.buttonText} value={item1.status_prglac}  > {item1.status_prglac}</Text> : null} */}
                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "CATL" ? (
                                <View>
                                  {item1.age_years == 0 ? (
                                    <Text
                                      style={styles.buttonText}
                                      value={item1.age_years}
                                    >
                                      {" :  "}
                                      {item1.age_months}{" "}
                                      {I18n.t("month")}
                                    </Text>
                                  ) : (
                                      <Text
                                        style={styles.buttonText}
                                        value={item1.age_years}
                                      >
                                        {" :  "}
                                        {item1.age_years}{" "}
                                        {I18n.t("year")} {" & "}
                                        {item1.age_months}{" "}
                                        {I18n.t("month")}
                                      </Text>
                                    )}
                                </View>
                              ) : null}
                            {Total[0].advert_type == "SELLER" &&
                              Total[0].prodsvc_id == "CATL" ? (
                                item1.price !== "0.00" ? (
                                  <NumberFormat
                                    value={parseFloat(item1.price)}
                                    displayType={"text"}
                                    thousandSeparator={true}
                                    // decimalSeparator={"."}
                                    // prefix={"Rs."}
                                    renderText={value =>
                                      <Text
                                        style={styles.buttonText}
                                        value={value}
                                      >
                                        {" :  "}
                                        {value}

                                      </Text>
                                    }
                                  />
                                ) : (
                                    <Text style={styles.buttonText}>
                                      {" :  "}
                                      {I18n.t("not_giv")}
                                    </Text>
                                  )
                              ) : null}

                            {Total[0].prodsvc_id == "CATL" ? (
                              <Text
                                style={styles.buttonText}
                                value={item1.comments}
                              >
                                {" :  "}
                                {item1.comments}
                              </Text>
                            ) : null}
                          </View>
                          <View
                            style={{
                              width: "30%",
                              marginTop: "3%",
                            }}
                          >
                            {item1.sold_status == "S" ? (
                              <Text style={styles.labal_sold}>
                                {item1.sold_status_des}
                              </Text>
                            ) : null}
                            {item1.sold_status == "A" ? (
                              <Text style={styles.labal_avi}>
                                {item1.sold_status_des}
                              </Text>
                            ) : null}
                            {item1.purch_status == "C" ? (
                              <Text style={styles.labal_sold}>
                                {item1.purch_status_des}
                              </Text>
                            ) : null}
                            {item1.purch_status == "O" ? (
                              <Text style={styles.labal_avi}>
                                {item1.purch_status_des}
                              </Text>
                            ) : null}
                          </View>
                        </View>
                      </View>
                      <View style={{ flexDirection: 'row', alignSelf: 'flex-end', marginRight: '3%' }}>
                        <TouchableOpacity style={styles.btn_tran} onPress={() => { this.toggle(Total[0].prodsvc_id, item1.advert_id, item1.ctlsale_rowno, Total[0].advert_type, item1.seq_no, item1.price, item1.sold_status, item1.available_bal, item1.sold_status_des, item1.equip_sale_rowno, item1.equip_price, item1.avail_bal, item1.fodder_sale_rowno, item1.price_perkg, item1.avail_bal, item1.slg_sale_rowno, item1.price_per_kg, item1.available_bal, item1.slgsale_feed_rowno, key) }}>
                          <Text style={styles.btn_tran_txt}>{I18n.t("edit")}</Text>
                        </TouchableOpacity>
                      </View>
                      {(this.state.view_edit == true) && (this.state.key == key) ? this.AdEdit() : null}
                    </View>
                  ))}
                </View>
              </View>
            </View>
            {/* ))} */}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
    // }
  }
}