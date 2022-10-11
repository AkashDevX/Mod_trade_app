'use strict';

import NetInfo from "@react-native-community/netinfo";
import React from 'react';
import { Alert, BackHandler, Image, KeyboardAvoidingView, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View, YellowBox } from 'react-native';
import I18n from 'react-native-i18n';
import RNPickerSelect from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/Ionicons';
import NumberFormat from "react-number-format";
import { APIUrl } from '../api/APIUrl';
import { pickerSelectStyles } from '../styles/SharedStyles';
import styles from '../styles/Styles';
import Loader from './Loader';
import { localstor } from './LocalStore';
import OfflineNotice from './OfflineNotice';


export default class MainScreen extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      Province: '',
      District: '',
      Pro_Ser: '',
      Ad_type: '',
      Ad_title: '',
      isLoading: true,
      PickerHolder: { 'province': [{ id: '', value: 'Select' }], 'distric': [{ id: '', value: 'Select' }], 'product': [{ id: '', value: 'Select' }], 'adtype': [{ id: '', value: 'Select' }], 'gender': [{ id: '', value: 'Select' }], 'parentstatus': [{ id: '', value: 'Select' }], 'breed_type': [{ id: '', value: 'Select' }], 'feed_type': [{ id: '', value: 'Select' }], 'equ_category': [{ id: '', value: 'Select' }] },
      DistrictHolder: [],
      AdHolder: [],
      ProfileDetails: { 'reg_user': { regno: '' }, 'ai_user': {} },
      Islogin: false,
      search: false,
      uniqueValue: 0,
      params: props.navigation.state.params,
      UserId: '',
      Lang: null,
      Token: null,
      isLoadingAd: true,
      isConnectedNow: true,
      UserName: '',
      AdID: '',
      count: 0,
      isEmpty: false,
      EqupmentSubItem: {
        'equip_cat': [{
          id: '', value: 'Select'
        }]
      },
      showSubCatItem: false
    }

    YellowBox.ignoreWarnings([
      'Warning: componentWillMount ',
      'Warning: This synthetic event is reused for performance reasons.',
      'Warning: componentWillReceiveProps is deprecated',
      'Warning: componentWillReceiveProps has been renamed',
      'Warning: Async Storage has been extracted from react-native core',
      'Warning: Each', 'Warning: Failed',
      'Warning: DatePickerAndroid has been merged with DatePickerIOS',
      'Warning: TimePickerAndroid has been merged with DatePickerIOS',
      'Warning: Can\'t perform a React state update on an unmounted component'
    ]);
  }

  ShowAlertWithDelay = () => {
    setTimeout(() => {
      this.getUserDetails();
      this.getPickerElement();
    }, 1000);
  }

  subscription = () =>
    NetInfo.fetch().then(state => {
      this.setState({ isConnectedNow: state.isConnected })
    });

  isConnectedFetchInterval = () =>
    setInterval(async () => {
      await NetInfo.fetch().then(state => {
        this.setState({ isConnectedNow: state.isConnected });
        this.ShowAlertWithDelay();
      });
    }, 1000);

  componentDidMount() {
    this.receiveLang();
    this.ShowAlertWithDelay();
    this.receiveToken();
    const { navigation } = this.props;
    this.focusListener = navigation.addListener('didFocus', () => {
      this.setState(({ uniqueValue }) => ({
        uniqueValue: uniqueValue + 1,
      }))
      this.setState({ isLoading: true });
      this.receiveToken();
      this.receiveID_ad();
      this.receiveLang();
      this.ShowAlertWithDelay();
    });
  }

  displayAlert = (msg) => {
    setTimeout(() => {
      Alert.alert(msg);
    }, 200)
  }

  receiveToken() {
    localstor.retrieveItem('userToken').then((result) => {
      if (result !== null) {
        this.setState({ Islogin: true, Token: result });
        this.saveNewToken(this.state.Token);
      } else {
        this.setState({ Islogin: false, Token: null });
        this.saveNewToken(null);
      }
    });
  }

  saveNewToken(userNewToken) {
    localstor.saveItem('userNewToken', userNewToken);
  }

  getUserDetails = () => {
    this.setState({ ProfileDetails: null });
    if (this.state.Token !== null) {
      fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/myprofile", {
        headers: {
          'Authorization': "Bearer" + " " + this.state.Token,
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      }).then((response) => response.json())
        .then((responseJson) => {
          this.setState({ isLoading: false, ProfileDetails: responseJson.data, UserName: responseJson.data.reg_user.user_shortname });
        }).catch((error) => { }, 5000);
    }
  }

  removeToken(e) {
    e.preventDefault();
    localstor.removeItem('userToken');
    this.props.navigation.goBack();
    this.props.navigation.push('MainScreen');
  }
  removePassword(e) {
    e.preventDefault();
    localstor.removeItem('UserPw');
  }

  saveLang(Sellang) {
    localstor.saveItem('SelLang', Sellang);
  }

  receiveLang() {
    localstor.retrieveItem('SelLang').then((result) => {
      if (result !== null) {
        this.setState({ Lang: result });
        I18n.locale = result;
        this.saveLang(result);
      } else {
        this.setState({ Lang: 'en' });
      }
    });
  }

  removeLang() {
    localstor.removeItem('SelLang');
    this.props.navigation.goBack()
  }

  componentWillMount() {
    BackHandler.addEventListener('hardwareBackPress', this.onBackPress);
  }

  componentWillUnmount() {
    if (this.subscription && typeof this.subscription.remove === 'function') {
      this.subscription.remove()
      clearInterval(this.isConnectedFetchInterval)
    }
    clearTimeout(this.t);
    this.focusListener.remove();
    this.Islogin = false;
    BackHandler.removeEventListener('hardwareBackPress', this.onBackPress);
  }

  onBackPress = () => {
    Alert.alert(
      I18n.t("exit_app_top"),
      I18n.t("exit_app_btm"),
      [
        { text: I18n.t("yes"), onPress: () => BackHandler.exitApp() },
        { text: I18n.t("no"), onPress: () => console.log('No press') }
      ],
      { cancelable: false },

    );
    return true;
  }

  getPickerElement = () => {
    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/searchdropdown", {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    }).then((response) => response.json())
      .then((responseJson) => {
        this.setState({ isLoading: false, PickerHolder: responseJson.data });
        console.log(this.state.isLoading, " in side");
      }).catch((error) => { }, 5000);
  }

  getEqupmentSubItem = (selCategory) => {
    this.setState({
      equCategoryMain: selCategory, search: false, EqupmentSubItem: {
        'equip_cat': []
      },
    })
    let urlsubcat = APIUrl.webserviceUrl + "/" + this.state.Lang + "/equp_list_forsearch/";
    fetch(urlsubcat + selCategory, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    }).then((response) => response.json())
      .then((responseJson) => {
        if (responseJson.data == null) {

          this.setState({
            EqupmentSubItem: {
              'equip_cat': []
            },
            showSubCatItem: false
          });
        } else {
          this.setState({ EqupmentSubItem: responseJson.data, showSubCatItem: true });
        }
      })
  }

  getDistrict = (selPro) => {
    this.setState({ Province: selPro, search: false });
    let myApiUrl = APIUrl.webserviceUrl + "/" + this.state.Lang + "/district/";

    fetch(myApiUrl + selPro, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    })
      .then((response) => response.json())
      .then((responseJson) => {
        if (responseJson.success == true) {
          this.setState({ isLoading: false, DistrictHolder: responseJson.data.distric, District: '' });
        }
        else {
          this.setState({ DistrictHolder: [], District: '' });
        }
      }).catch((error) => {
        console.error(error);
      });
  }

  scrollToInitialPosition = () => {
    this.scrollViewRef.scrollTo({ y: 550 });
  }

  SearchFunction = (e) => {
    this.setState({ isLoading: true });
    const { Province } = this.state;
    const { District } = this.state;
    const { Pro_Ser } = this.state;
    const { Ad_type } = this.state;
    const { AdID } = this.state;
    const { Ad_title } = this.state;
    const { Breed_type } = this.state;
    const { Gender } = this.state;
    const { Parenting_stu } = this.state;
    const { Price_Rang } = this.state;
    const { feedType } = this.state;
    const { equCategoryMain } = this.state;
    const { EquCatSub } = this.state;

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/search_ad", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        province_id: Province,
        district_id: District,
        product_id: Pro_Ser,
        adtype_id: Ad_type,
        advert_id: AdID,
        breed_type: Breed_type,
        gender: Gender,
        status_ofparenting: Parenting_stu,
        price: Price_Rang,
        feed_type: feedType,
        title: Ad_title,
        equ_category: equCategoryMain,
        equipmnt_item_id: EquCatSub

      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          if (this.state.AdID == '') {
            this.setState({
              AdHolder: responseJson.data,
              search: true,
              isLoading: false,
              isEmpty: true
            });
          } else {
            this.setState({
              search: true,
              isLoading: false
            });
            this.props.navigation.push("FullAdView", {
              TotalJson: responseJson.data
            });
          }
        } else if (responseJson.message == "The given data was invalid.") {
          this.setState({ AdHolder: [], isLoading: false, search: false });
          if (responseJson.errors.product_id) {
            this.displayAlert(responseJson.errors.product_id.toString());
          } else if (responseJson.errors.adtype_id) {
            this.displayAlert(responseJson.errors.adtype_id.toString());
          } else {
            this.displayAlert(responseJson.message);
          }
        }
        else {
          this.setState({ AdHolder: [], isLoading: false, search: false });
          this.displayAlert(responseJson.message);
        }
      })
      .catch(error => {
        this.setState({ error, isLoading: false });
        console.error(error);
      });
  }

  saveID_ad(ID_ad) {
    localstor.saveItem('ID_ad', ID_ad);
  }

  receiveID_ad() {
    localstor.retrieveItem('ID_ad').then((result) => {
      if (result !== null) {
        this.setState({ AdID: result });
      } else {
        this.setState({ AdID: '' });
      }
    });
  }

  removeID_ad(e) {
    console.log(e);
    e.preventDefault();
    localstor.removeItem("ID_ad");
  }

  goToFullAdvPage = (id_ad) => {
    this.setState({ isLoading: true })
    this.saveID_ad(id_ad);
    this.receiveID_ad();
    setTimeout(e => {
      this.SearchFunction(e);
    }, 1000);
  }

  AdList = () => {
    return (
      this.state.AdHolder.map((item, key) => {
        return (
          <View>
            <View style={styles.other}>
              <View style={styles.AdTotal}>
                {this.state.Pro_Ser == "SERV_AI" ? (
                  <View style={styles.cardView} key={key}>
                    <Text
                      style={[
                        styles.title,
                        {
                          marginTop: "-2%",
                          alignSelf: "center",
                          fontSize: 20
                        }
                      ]}
                    >
                      {item.title}
                    </Text>
                    <View style={styles.cardcontiner}>
                      <View style={{ width: "20%", marginTop: "1%" ,marginRight :"3%"}}>
                        {this.state.Pro_Ser == "SERV_AI" ? (
                          <Image
                            source={require("../assets/ai_ad.png")}
                          />
                        ) : null}
                      </View>
                      <View style={{ width: "32%" }}>
                        <Text style={styles.buttonText1}>
                          {I18n.t("ad_id")}
                        </Text>
                        <Text style={styles.buttonText1}>
                          {I18n.t("ai_reg_no")}
                        </Text>
                        <Text style={styles.buttonText1}>
                          {I18n.t("dis_name")}
                        </Text>
                        
                        <Text style={styles.buttonText1}>
                          {I18n.t("ai_type")}
                        </Text>
                        <Text style={styles.buttonText1}>
                          {I18n.t("ex_date")}
                        </Text>
                        <Text style={styles.buttonText1}>
                          {I18n.t("vet_rang")}
                        </Text>
                      </View>
                      <View style={{ width: "30%" }}>
                        <Text
                          style={styles.buttonText1}
                          value={item.advert_id}
                        >
                          {" :  "}
                          {item.advert_id}
                        </Text>
                        <Text
                          style={styles.buttonText1}
                          value={item.ai_regno}
                        >
                          {" :  "}
                          {item.ai_regno}
                        </Text>
                        <Text
                          style={styles.buttonText1}
                          value={item.dist_id}
                        >
                          {" :  "}
                          {item.dist_des}
                        </Text>
                        
                        <Text
                          style={styles.buttonText1}
                          value={item.ai_org_type}
                        >
                          {" :  "}
                          {item.ai_org_type_des}
                        </Text>
                        <Text
                          style={styles.buttonText1}
                          value={item.expires_on}
                        >
                          {" :  "}
                          {item.expires_on}
                        </Text>
                        <Text
                          style={styles.buttonText1}
                          value={item.vet_range}
                        >
                          {" :  "}
                          {item.vet_range}
                        </Text>
                      </View>
                      <View style={{ width: "18%", marginTop: "1%", }}>
                        {item.available_status == "S" ? (
                          <Text style={styles.labal_sold}>
                            {item.available_status_des}
                          </Text>
                        ) : null}
                        {item.available_status == "A" ? (
                          <Text style={styles.labal_avi}>
                            {item.available_status_des}
                          </Text>
                        ) : null}
                        {item.available_status == "C" ? (
                          <Text style={styles.labal_sold}>
                            {item.available_status_des}
                          </Text>
                        ) : null}
                        {item.available_status == "O" ? (
                          <Text style={styles.labal_avi}>
                            {item.available_status_des}
                          </Text>
                        ) : null}
                      </View>
                    </View>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.cardView}
                    underlayColor="white"
                    key={key}
                    onPress={() => this.goToFullAdvPage(item.advert_id)}
                  >
                    <Text
                      style={[
                        styles.title,
                        {
                          marginTop: "-2%",
                          alignSelf: "center",
                          fontSize: 20
                        }
                      ]}
                    >
                      {item.title}
                    </Text>
                    <View style={styles.cardcontiner}>
                      <View style={{ width: "30%", marginTop: "1%", marginRight: "2%", }}>
                        {this.state.Ad_type == "SELLER" &&
                          this.state.Pro_Ser == "CATL" ? (
                          <Image
                            source={require("../assets/cattle_ad.png")}
                          />
                        ) :
                          null}
                        {this.state.Ad_type == "BUYER" &&
                          this.state.Pro_Ser == "CATL" ? (
                          <Image
                            source={require("../assets/cattle_ad.png")}
                          />
                        ) : null}
                        {this.state.Ad_type == "SELLER" &&
                          this.state.Pro_Ser == "FEED_FOD" ? (
                          <Image
                            source={require("../assets/fodder_ad.png")}
                          />
                        ) : null}
                        {this.state.Ad_type == "BUYER" &&
                          this.state.Pro_Ser == "FEED_FOD" ? (
                          <Image
                            source={require("../assets/fodder_ad.png")}
                          />
                        ) : null}
                        {this.state.Ad_type == "SELLER" &&
                          this.state.Pro_Ser == "FEED_SIL" ? (
                          <Image
                            source={require("../assets/silage_ad.png")}
                          />
                        ) : null}
                        {this.state.Ad_type == "BUYER" &&
                          this.state.Pro_Ser == "FEED_SIL" ? (
                          <Image
                            source={require("../assets/silage_ad.png")}
                          />
                        ) : null}
                        {this.state.Ad_type == "SELLER" &&
                          this.state.Pro_Ser == "EQU" ? (
                          <Image
                            source={require("../assets/equ_ad.png")}
                          />
                        ) : null}
                        {this.state.Ad_type == "BUYER" &&
                          this.state.Pro_Ser == "EQU" ? (
                          <Image
                            source={require("../assets/equ_ad.png")}
                          />
                        ) : null}
                        {this.state.Pro_Ser == "SERV_AI" ? (
                          <Image
                            source={require("../assets/ai_ad.png")}
                          />
                        ) : null}
                      </View>
                      <View style={{ width: "30%" }}>
                        <Text style={styles.buttonText1}>
                          {I18n.t("ad_id")}
                        </Text>
                        <Text style={styles.buttonText1}>
                          {I18n.t("dis_name")}
                        </Text>
                        <Text style={styles.buttonText1}>
                          {I18n.t("impressions")}
                        </Text>
                        {this.state.Ad_type == "SELLER" &&
                          this.state.Pro_Ser == "FEED_FOD" ? (
                          <Text style={styles.buttonText1}>
                            {I18n.t("pri_per_kg")}
                          </Text>
                        ) : null}

                        <Text style={styles.buttonText1}>
                          {I18n.t("ex_date")}
                        </Text>
                      </View>
                      <View style={{ width: "30%" }}>
                        <Text
                          style={styles.buttonText1}
                          value={item.advert_id}
                        >
                          {" :  "}{item.advert_id}
                        </Text>
                        <Text
                          style={styles.buttonText1}
                          value={item.dist_id}
                        >
                          {" :  "}{item.dist_des}
                        </Text>
                        <Text
                          style={styles.buttonText1}
                          value={item.impressions}
                        >
                          {" :  "}{item.impressions}
                        </Text>
                        {this.state.Ad_type == "SELLER" &&
                          this.state.Pro_Ser == "FEED_FOD" ? (
                          <Text
                            style={styles.buttonText1}
                            value={item.price_perkg_atgate}
                          >
                            {" :  "}{item.price_perkg_atgate}
                          </Text>
                        ) : null}
                        <Text
                          style={styles.buttonText1}
                          value={item.expires_on}
                        >
                          {" :  "}{item.expires_on}
                        </Text>
                      </View>

                    </View>
                    <View style={{ width: "100%", marginTop: "1%", marginLeft: "5%" }}>
                      {item.available_status == "S" ? (
                        <Text style={styles.labal_sold}>
                          {item.available_status_des}
                        </Text>
                      ) : null}
                      {item.available_status == "A" ? (
                        <Text style={styles.labal_avi}>
                          {item.available_status_des}
                        </Text>
                      ) : null}
                      {item.available_status == "C" ? (
                        <Text style={styles.labal_sold}>
                          {item.available_status_des}
                        </Text>
                      ) : null}
                      {item.available_status == "O" ? (
                        <Text style={styles.labal_avi}>
                          {item.available_status_des}
                        </Text>
                      ) : null}
                    </View>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        );
      })
    );
  }

  isCloseToBottom({ layoutMeasurement, contentOffset, contentSize }) {
    return layoutMeasurement.height + contentOffset.y
      >= contentSize.height - 50;
  }

  SearchBack = () => {
    console.log("back");
    this.setState({ search: false })
  }

  render() {
    const { navigate } = this.props.navigation;
    const keyboardVerticalOffset = Platform.OS === 'ios' ? 90 : 0
    return (
      <View>
        <OfflineNotice />
        <Loader isLoading={this.state.isLoading} />
        <SafeAreaView>
          <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : null}
            keyboardVerticalOffset={keyboardVerticalOffset}>
            <ScrollView
              ref={ref => {
                this.scrollViewRef = ref;
              }}
              onLayout={this.scrollToInitialPosition}
            >
              <View style={styles.MainContainer}>
                <View style={styles.topbox}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <View style={{ marginLeft: '2%' }}>
                    </View>
                    <View style={{ marginLeft: '-40%' }}>
                    </View>
                    <View style={styles.btncontainer}>
                      {this.state.Islogin == true ? (
                        <TouchableOpacity
                          style={styles.btn_tran}
                          onPress={() =>

                            navigate("MyProfile", {
                              Details: this.state.ProfileDetails
                            })
                          }
                        >
                          <Text style={styles.btn_tran_txt}>
                            {this.state.UserName}
                          </Text>
                        </TouchableOpacity>
                      ) : (
                        <TouchableOpacity
                          style={styles.btn_tran}
                          onPress={() =>
                            navigate("Register")
                          }
                        >
                          <Text style={styles.btn_tran_txt}>
                            {I18n.t("register")}
                          </Text>
                        </TouchableOpacity>
                      )}
                      {this.state.Islogin == true ? (
                        <TouchableOpacity
                          style={styles.btn_tran}
                          onPress={e => {
                            this.removeToken(e);
                          }}
                        >
                          <Text style={styles.btn_tran_txt}>
                            {I18n.t("logout")}
                          </Text>
                        </TouchableOpacity>
                      ) : (
                        <TouchableOpacity
                          style={styles.btn_tran}
                          onPress={() =>
                            navigate("Login")
                          }
                        >
                          <Text style={styles.btn_tran_txt}>
                            {I18n.t("login")}
                          </Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                  <View style={styles.searchbar}>
                    <View style={{ flexDirection: "row" }}>
                      <Text style={[styles.textitem, { width: "50%" }]}>
                        {I18n.t("province")}
                      </Text>
                      <Text style={[styles.textitem, { width: "50%" }]}>
                        {I18n.t("district")}
                      </Text>
                    </View>
                    <View style={{ flexDirection: "row" }}>
                      <View
                        style={[styles.pickerStyle, { width: "50%", marginRight: 5 }]}
                      >
                        <RNPickerSelect
                          placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                          items={this.state.PickerHolder["province"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                          onValueChange={(value) =>
                            this.getDistrict(value)
                          }
                          value={this.state.Province}
                          ref={(el) => {
                            this.provincePicker = el;
                          }}
                          InputAccessoryView={this.InputAccessoryView}
                          useNativeAndroidPickerStyle={true}
                          Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                          style={{ ...pickerSelectStyles }}
                        />
                      </View>

                      <View
                        style={[styles.pickerStyle, { width: "50%" }]}
                      >
                        <RNPickerSelect
                          placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                          items={this.state.DistrictHolder.map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                          onValueChange={(value) =>
                            this.setState({ District: value, search: false })
                          }
                          value={this.state.District}
                          ref={(el) => {
                            this.districtPicker = el;
                          }}
                          InputAccessoryView={this.InputAccessoryView}
                          useNativeAndroidPickerStyle={true}
                          Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                          style={{ ...pickerSelectStyles }}
                        />
                      </View>
                    </View>

                    <View style={{ flexDirection: "row" }}>
                      <Text style={[styles.textitem, { width: "50%" }]}>
                        {I18n.t("pro_ser")} *
                      </Text>
                      {this.state.Pro_Ser !== "SERV_AI" ? (<Text style={[styles.textitem, { width: "50%" }]}>
                        {I18n.t("ad_type")} *
                      </Text>) : null}
                    </View>
                    <View style={{ flexDirection: "row" }}>
                      <View
                        style={[styles.pickerStyle, { width: "50%", marginRight: 5 }]}
                      >
                        <RNPickerSelect
                          placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                          items={this.state.PickerHolder["product"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                          onValueChange={(value) =>
                            this.setState({ Pro_Ser: value, search: false, Price_Rang: null })
                          }
                          value={this.state.Pro_Ser}
                          ref={(el) => {
                            this.productPicker = el;
                          }}
                          InputAccessoryView={this.InputAccessoryView}
                          useNativeAndroidPickerStyle={true}
                          Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                          style={{ ...pickerSelectStyles }}
                        />
                      </View>

                      {this.state.Pro_Ser !== "SERV_AI" ? (<View
                        style={[styles.pickerStyle, { width: "50%", }]}
                      >
                        <RNPickerSelect
                          placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                          items={this.state.PickerHolder["adtype"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                          onValueChange={(value) =>
                            this.setState({ Ad_type: value, search: false })
                          }
                          value={this.state.Ad_type}
                          ref={(el) => {
                            this.adTypePicker = el;
                          }}
                          InputAccessoryView={this.InputAccessoryView}
                          useNativeAndroidPickerStyle={true}
                          Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                          style={{ ...pickerSelectStyles }}
                        />
                      </View>) : null}
                    </View>

                    {this.state.Pro_Ser !== '' ?
                      (<View style={{ flexDirection: "row" }}>

                        <Text style={[styles.textitem, { width: "50%" }]}>
                          {I18n.t("title")}
                        </Text>
                      </View>) : null}

                    {this.state.Pro_Ser !== '' ?
                      (<View style={{ flexDirection: "row" }}>

                        <TextInput
                          returnKeyType="next"
                          placeholder={I18n.t("title")}
                          onChangeText={Ad_title => this.setState({ Ad_title })}
                          placeholderTextColor="#6F6E6E"
                          maxLength={30}
                          value={this.state.Ad_title}
                          style={[styles.txtinput, { width: "100%" }]}
                          autoCorrect={false}
                        ></TextInput>
                      </View>) : null}

                    {this.state.Pro_Ser == "CATL" ?
                      (<View>
                        <View style={{ flexDirection: "row" }}>
                          <Text style={[styles.textitem, { width: "50%" }]}>
                            {I18n.t("breed_type")}
                          </Text>
                          <Text style={[styles.textitem, { width: "50%" }]}>
                            {I18n.t("gender")}
                          </Text>
                        </View>

                        <View style={{ flexDirection: "row" }}>
                          <View
                            style={[styles.pickerStyle, { width: "50%", marginRight: 5 }]}
                          >
                            <RNPickerSelect
                              placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                              items={this.state.PickerHolder["breed_type"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                              onValueChange={(value) =>
                                this.setState({ Breed_type: value, search: false })
                              }
                              value={this.state.Breed_type}
                              ref={(el) => {
                                this.breedTypePicker = el;
                              }}
                              InputAccessoryView={this.InputAccessoryView}
                              useNativeAndroidPickerStyle={true}
                              Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                              style={{ ...pickerSelectStyles }}
                            />
                          </View>
                          <View
                            style={[styles.pickerStyle, { width: "50%" }]}
                          >
                            <RNPickerSelect
                              placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                              items={this.state.PickerHolder["gender"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                              onValueChange={(value) =>
                                this.setState({ Gender: value, search: false })
                              }
                              value={this.state.Gender}
                              ref={(el) => {
                                this.genderPicker = el;
                              }}
                              InputAccessoryView={this.InputAccessoryView}
                              useNativeAndroidPickerStyle={true}
                              Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                              style={{ ...pickerSelectStyles }}
                            />
                          </View>
                        </View>

                        <View style={{ flexDirection: "row" }}>
                          <Text style={[styles.textitem, { width: "50%" }]}>
                            {I18n.t("status_parenting")}
                          </Text>
                          <Text style={[styles.textitem, { width: "50%" }]}>
                            {I18n.t("price_rang")}
                          </Text>
                        </View>

                        <View style={{ flexDirection: "row" }}>
                          <View
                            style={[styles.pickerStyle, { width: "50%" }]}
                          >
                            <RNPickerSelect
                              placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                              items={this.state.PickerHolder["parentstatus"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                              onValueChange={(value) =>
                                this.setState({ Parenting_stu: value, search: false })
                              }
                              value={this.state.Parenting_stu}
                              ref={(el) => {
                                this.parentPicker = el;
                              }}
                              InputAccessoryView={this.InputAccessoryView}
                              useNativeAndroidPickerStyle={true}
                              Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                              style={{ ...pickerSelectStyles }}
                            />
                          </View>
                          <NumberFormat
                            value={this.state.Price_Rang}
                            displayType={"text"}
                            thousandSeparator={true}
                            decimalSeparator={"."}
                            renderText={value => (
                              <TextInput
                                placeholder={I18n.t("price_rang")}
                                returnKeyType="next"
                                onChangeText={Price_Rang => this.setState({ Price_Rang, search: false })}
                                value={value}
                                placeholderTextColor="#6F6E6E"
                                maxLength={13}
                                style={[styles.txtinput, { width: "50%", marginLeft: 5 }]}
                                keyboardType="numeric"
                                autoCorrect={false}
                              />
                            )}
                          />
                        </View>
                      </View>) : null}

                    {this.state.Pro_Ser == "FEED_SIL" ? (
                      <View>
                        <View style={{ flexDirection: "row" }}>
                          <Text style={[styles.textitem, { width: "50%" }]}>
                            {I18n.t("feed_type")}
                          </Text>
                          <Text style={[styles.textitem, { width: "50%" }]}>
                            {I18n.t("price_rang")}
                          </Text>
                        </View>

                        <View style={{ flexDirection: "row" }}>
                          <View
                            style={[styles.pickerStyle, { width: "50%" }]}
                          >
                            <RNPickerSelect
                              placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                              items={this.state.PickerHolder["feed_type"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                              onValueChange={(value) =>
                                this.setState({ feedType: value, search: false })
                              }
                              value={this.state.feedType}
                              ref={(el) => {
                                this.feedTypePicker = el;
                              }}
                              InputAccessoryView={this.InputAccessoryView}
                              useNativeAndroidPickerStyle={true}
                              Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                              style={{ ...pickerSelectStyles }}
                            />
                          </View>
                          <NumberFormat
                            value={this.state.Price_Rang}
                            displayType={"text"}
                            thousandSeparator={true}
                            decimalSeparator={"."}
                            renderText={value => (
                              <TextInput
                                placeholder={I18n.t("price_rang")}
                                returnKeyType="next"
                                onChangeText={Price_Rang => this.setState({ Price_Rang, search: false })}
                                value={value}
                                placeholderTextColor="#6F6E6E"
                                maxLength={13}
                                style={[styles.txtinput, { width: "50%", marginLeft: 5 }]}
                                keyboardType="numeric"
                                autoCorrect={false}
                              />
                            )}
                          />
                        </View>
                      </View>
                    ) : null}
                    {this.state.Pro_Ser == "FEED_FOD" ? (
                      <View>
                        <View style={{ flexDirection: "row" }}>
                          <Text style={[styles.textitem, { width: "50%" }]}>
                            {I18n.t("fodder_type")}
                          </Text>
                          <Text style={[styles.textitem, { width: "50%" }]}>
                            {I18n.t("price_rang")}
                          </Text>
                        </View>

                        <View style={{ flexDirection: "row" }}>
                          <View
                            style={[styles.pickerStyle, { width: "50%" }]}
                          >
                            <RNPickerSelect
                              placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                              items={this.state.PickerHolder["feed_type"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                              onValueChange={(value) =>
                                this.setState({ feedType: value, search: false })
                              }
                              value={this.state.feedType}
                              ref={(el) => {
                                this.feedTypePicker_1 = el;
                              }}
                              InputAccessoryView={this.InputAccessoryView}
                              useNativeAndroidPickerStyle={true}
                              Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                              style={{ ...pickerSelectStyles }}
                            />
                          </View>
                          <NumberFormat
                            value={this.state.Price_Rang}
                            displayType={"text"}
                            thousandSeparator={true}
                            decimalSeparator={"."}
                            renderText={value => (
                              <TextInput
                                placeholder={I18n.t("price_rang")}
                                returnKeyType="next"
                                onChangeText={Price_Rang => this.setState({ Price_Rang, search: false })}
                                value={value}
                                placeholderTextColor="#6F6E6E"
                                maxLength={13}
                                style={[styles.txtinput, { width: "50%", marginLeft: 5 }]}
                                keyboardType="numeric"
                                autoCorrect={false}
                              />
                            )}
                          />
                        </View>
                      </View>
                    ) : null}

                    {this.state.Pro_Ser == "EQU" ? (
                      <View>
                        <View style={{ flexDirection: "row" }}>
                          <Text style={[styles.textitem, { width: "50%" }]}>
                            {I18n.t("price_rang")}
                          </Text>
                        </View>

                        <View style={{ flexDirection: "row" }}>
                          <NumberFormat
                            value={this.state.Price_Rang}
                            displayType={"text"}
                            thousandSeparator={true}
                            decimalSeparator={"."}
                            renderText={value => (
                              <TextInput
                                placeholder={I18n.t("price_rang")}
                                returnKeyType="next"
                                onChangeText={Price_Rang => this.setState({ Price_Rang, search: false })}
                                value={value}
                                placeholderTextColor="#6F6E6E"
                                maxLength={13}
                                style={[styles.txtinput, { width: "50%", }]}
                                keyboardType="numeric"
                                autoCorrect={false}
                              />
                            )}
                          />
                        </View>

                        <View style={{ flexDirection: "row" }}>
                          <Text style={[styles.textitem]}>
                            {I18n.t("equ_cate")}
                          </Text>
                        </View>
                        <View
                          style={[styles.pickerStyle]}
                        >
                          <RNPickerSelect
                            placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                            items={this.state.PickerHolder["equ_category"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                            onValueChange={(value) =>
                              this.getEqupmentSubItem(value)
                            }
                            value={this.state.equCategoryMain}
                            ref={(el) => {
                              this.equCategoryMainPicker = el;
                            }}
                            InputAccessoryView={this.InputAccessoryView}
                            useNativeAndroidPickerStyle={true}
                            Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                            style={{ ...pickerSelectStyles }}
                          />
                        </View>

                        {this.state.showSubCatItem ? (
                          <View>
                            <View style={{ flexDirection: "row" }}>
                              <Text style={[styles.textitem]}>
                                {I18n.t("equ_sbcat")}
                              </Text>
                            </View>
                            <View
                              style={[styles.pickerStyle]}
                            >
                              <RNPickerSelect
                                placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                                items={this.state.EqupmentSubItem["equip_cat"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                onValueChange={(value) => {
                                  this.setState({ EquCatSub: value });
                                }}
                                value={this.state.EquCatSub}
                                ref={(el) => {
                                  this.equCategoryMainPicker = el;
                                }}
                                InputAccessoryView={this.InputAccessoryView}
                                useNativeAndroidPickerStyle={true}
                                Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                style={{ ...pickerSelectStyles }}
                              />
                            </View>
                          </View>
                        ) : null}

                      </View>
                    ) : null}
                    {this.state.isEmpty ? (<TouchableOpacity
                      onPress={() => {
                        this.scrollViewRef.scrollToEnd({ animated: true });
                      }}
                      style={{
                        borderWidth: 1,
                        borderColor: 'rgba(0,0,0,0.2)',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 50,
                        height: 50,
                        backgroundColor: '#fff',
                        borderRadius: 50,
                        marginTop: 10,
                        alignSelf: "center"
                      }}
                    >
                      <Image source={require("../assets/down-arrow.png")} />
                    </TouchableOpacity>) : null}


                    <TouchableOpacity
                      style={[styles.AllBtn, { marginBottom: "-1%" }]}
                      onPress={e => {
                        this.SearchFunction(e);
                      }}
                    >
                      <Text style={styles.btn_txt}>
                        {I18n.t("submit_btn")}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {this.state.search == true ? (
                  <Text style={styles.title}>{I18n.t("all_ad")}</Text>
                ) : null}
                {this.state.search == true ? this.AdList() : null}
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    );
  }
}
