"use strict";

import moment from 'moment';
import React from 'react';
import { Alert, BackHandler, Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";
import DatePicker from "react-native-datepicker";
import I18n from "react-native-i18n";
import RNPickerSelect from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/Ionicons';
import { APIUrl } from "../api/APIUrl";
import COLOR from "../styles/Color";
import { pickerSelectStyles } from '../styles/SharedStyles';
import styles from "../styles/Styles";
import Loader from "./Loader";
import { localstor } from "./LocalStore";



export default class MyAd extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      Pro_Ser: "",
      App_stat: "A",
      Act_stat: "ACT",
      isLoading: true,
      PickerHolder: {
        product: [{ id: "", value: "Select" }],
        approve_status: [{ id: "", value: "Select" }]
      },
      AdHolder: [],
      Islogin: false,
      search: false,
      uniqueValue: 0,
      Lang: null,
      Token: null,
      isConnectedNow: null,
      date_cr_fr: '',
      date_cr_to: '',
      date_ex_fr: '',
      date_ex_to: '',
      date_max_to: '',
      Pro_Ser: null
    };
  }

  SearchFunction = () => {
    this.setState({ isLoading: true, search: false });
    const { Pro_Ser } = this.state;
    const { App_stat } = this.state;
    const { Act_stat } = this.state;
    const { date_cr_fr } = this.state;
    const { date_cr_to } = this.state;
    const { date_ex_fr } = this.state;
    const { date_ex_to } = this.state;

    if (this.state.Token !== null) {
      fetch(
        APIUrl.webserviceUrl +
        "/" +
        this.state.Lang +
        "/srchmyadverts",
        {
          method: "POST",
          headers: {
            'Authorization': "Bearer" + " " + this.state.Token,
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ser_proname: Pro_Ser,
            created_to_date: date_cr_to,
            created_from_date: date_cr_fr,
            expire_to_date: date_ex_to,
            expire_from_date: date_ex_fr,
            active_stat: Act_stat,
            apprv_stat: App_stat
          })
        }
      )
        .then(response => response.json())
        .then(responseJson => {
          console.log(Act_stat);
          if (responseJson.success == true) {
            this.setState({
              AdHolder: responseJson.data,
              search: true,
              isLoading: false
            });

          } else {
            this.setState({
              AdHolder: [],
              isLoading: false,
              search: false,
            });
            this.displayAlert(responseJson.message);
          }
        })
        .catch(error => {
          this.setState({ error, isLoading: false });
          console.error(error);
        });
    } else {
      this.setState({ isLoading: false });
    }
  };

  saveID_adv(ID_adv) {
    localstor.saveItem('ID_adv', ID_adv);
  }

  goToAdvEditPage = (ID_adv, Type_adv, Pro_type, quty_, ap_status) => {
    this.setState({ isLoading: true });
    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/search_ad", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        province_id: "",
        district_id: "",
        product_id: Pro_type,
        adtype_id: Type_adv,
        advert_id: ID_adv,
        approval_status: ap_status
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          if (ID_adv == '') {
            this.setState({
              search: true,
              isLoading: false
            });
          } else {
            this.setState({
              search: true,
              isLoading: false,
            });
            this.props.navigation.push("AdvEdit", {
              TotalJson: responseJson.data

            });


          }
        } else if (responseJson.message == "The given data was invalid.") {
          this.setState({ isLoading: false, search: false });
          if (responseJson.errors.product_id) {
            this.displayAlert(responseJson.errors.product_id.toString());
          } else if (responseJson.errors.adtype_id) {
            this.displayAlert(responseJson.errors.adtype_id.toString());
          } else {
            this.displayAlert(responseJson.message);
          }
        }
        else {
          this.setState({ isLoading: false, search: false });
          this.displayAlert(responseJson.message);
        }
      })
      .catch(error => {
        this.setState({ error, isLoading: false });
        console.error(error);
      });
  }

  goToAdvExtendPage = (ID_adv) => {
    this.saveID_adv(ID_adv);
    this.props.navigation.push("AdvExtend");
  }

  goToAdvDisconPage = (ID_adv) => {
    this.saveID_adv(ID_adv);
    this.props.navigation.push("AdvDiscon");
  }
  onDeletePress = (ID_adv, Type_adv, Pro_type) => {
    Alert.alert(
      I18n.t("delete_top"),
      I18n.t("delete_btm"),
      [
        { text: I18n.t("yes"), onPress: () => this.FunctionDelete(ID_adv, Type_adv, Pro_type) },
        { text: I18n.t("no"), onPress: () => console.log('No pressed') }
      ],
      { cancelable: false },

    );
    return true;
  }
  FunctionDelete = (ID_adv, Type_adv, Pro_type) => {
    console.log('Advertisemnt ID came inside :' + ID_adv)
    fetch(APIUrl.webserviceUrl + "/" +
      this.state.Lang +
      "/del_pend_ads", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        advrtId: ID_adv,
        adtype_id: Type_adv,
        product_id: Pro_type,
      })
    })

      .then(response => response.json())
      .then(responseJson => {
        
        if(responseJson.success===true)
        {
          this.displayAlert(responseJson.message);
          this.SearchFunction();
        }
        else{
          this.displayAlert(responseJson.message);
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  AdList = () => {
    
    return (
      this.state.AdHolder.map((item, key) => {
        const cr = moment(item.date_of_advert).format("YYYY-MM-DD");
        return (
          <View>
            <View style={styles.other}>
              <View style={styles.AdTotal}>
                <View
                  style={styles.cardViewMyAd}
                  underlayColor="white"
                  key={key}
                >
                  <View style={styles.cardcontiner}>
                    <View style={{ width: "30%", marginTop: "5%" }}>
                      {item.prodsvc_id == "CATL" ? (
                        <Image
                          source={require("../assets/cattle_ad.png")}
                        />
                      ) : null}

                      {item.prodsvc_id == "FEED_FOD" ? (
                        <Image
                          source={require("../assets/fodder_ad.png")}
                        />
                      ) : null}
                      {item.prodsvc_id == "FEED_SIL" ? (
                        <Image
                          source={require("../assets/silage_ad.png")}
                        />
                      ) : null}
                      {item.prodsvc_id == "EQU" ? (
                        <Image
                          source={require("../assets/equ_ad.png")}
                        />
                      ) : null}
                      {item.prodsvc_id == "SERV_AI" ? (
                        <Image
                          source={require("../assets/ai_ad.png")}
                        />
                      ) : null}
                    </View>
                    <View style={{ width: "34%" }}>
                      <Text style={styles.buttonText1}>
                        {I18n.t("ad_id")}{" "}
                      </Text>
                      <Text style={styles.buttonText1}>
                        {I18n.t("ad_type")}{" "}
                      </Text>
                      <Text style={styles.buttonText1}>
                        {I18n.t("Ad_Create_Date")}{" "}
                      </Text>
                      <Text style={styles.buttonText1}>
                        {I18n.t("day")}{" "}
                      </Text>
                      <Text style={styles.buttonText1}>
                        {I18n.t("ex_date")}{" "}
                      </Text>
                      <Text style={styles.buttonText1}>
                        {I18n.t("dis_name")}{" "}
                      </Text>
                      <Text style={styles.buttonText1}>
                        {I18n.t("impressions")}{" "}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.buttonText1}>: </Text>
                      <Text style={styles.buttonText1}>: </Text>
                      <Text style={styles.buttonText1}>: </Text>
                      <Text style={styles.buttonText1}>: </Text>
                      <Text style={styles.buttonText1}>: </Text>
                      <Text style={styles.buttonText1}>: </Text>
                      <Text style={styles.buttonText1}>: </Text>
                    </View>
                    <View style={{ width: "35%" }}>
                      <Text
                        style={styles.buttonText1}
                        value={item.advert_id}
                      >
                        {item.advert_id}
                      </Text>
                      <Text
                        style={styles.buttonText1}
                        value={item.advert_type}
                      >
                        {item.ad_type_des_en}
                      </Text>
                      <Text
                        style={styles.buttonText1}
                        value={cr}
                      >
                        {cr}
                      </Text>
                      <Text
                        style={styles.buttonText1}
                        value={item.advert_duration}
                      >
                        {item.advert_duration}
                      </Text>
                      <Text
                        style={styles.buttonText1}
                        value={item.expires_on}
                      >
                        {item.expires_on}
                      </Text>
                      <Text
                        style={styles.buttonText1}
                        value={item.dist_id}
                      >
                        {item.dist_name_en}
                      </Text>
                      <Text
                        style={styles.buttonText1}
                        value={item.impressions}
                      >
                        {item.impressions}
                      </Text>
                    </View>
                  </View>

                  <View style={{ flexDirection: 'row', width: "100%", marginLeft: '35%' }}>
                    <View style={{ marginTop: "5%", marginBottom: "5%", flexDirection: 'row', alignItems: 'flex-start', marginLeft: '-10%' }}>
                      <View style={{}}>
                        {item.approval_status == "P" ? (
                          <Text style={styles.labal_pand}>
                            {item.approval_status_des}
                          </Text>
                        ) : null}
                        {item.approval_status == "A" ? (
                          <Text style={styles.labal_avi}>
                            {item.approval_status_des}
                          </Text>
                        ) : null}
                        {item.approval_status == "R" ? (
                          <Text style={styles.labal_sold}>
                            {item.approval_status_des}
                          </Text>
                        ) : null}
                      </View>
                      <View style={{ marginRight: '20%' }}>
                        {item.active_status_id == "DISC" ? (
                          <Text style={styles.labal_pand}>
                            {item.active_status_des}
                          </Text>
                        ) : null}
                        {item.active_status_id == "ACT" ? (
                          <Text style={styles.labal_avi}>
                            {item.active_status_des}
                          </Text>
                        ) : null}
                        {item.active_status_id == "EXP" ? (
                          <Text style={styles.labal_sold}>
                            {item.active_status_des}
                          </Text>
                        ) : null}
                      </View>
                    </View>
                  </View>

                  <View style={{ flexDirection: 'row', alignSelf: 'flex-end', marginBottom: '4%', marginRight: '3%' }}>
                  {item.approval_status != "P" ? (
                    <TouchableOpacity style={item.approval_status !== 'A' || item.active_status_id == 'DISC' ? styles.btn_tran_dis : styles.btn_tran} disabled={item.approval_status !== 'A' || item.active_status_id == 'DISC'} onPress={() => this.goToAdvEditPage(item.advert_id, item.advert_type, item.prodsvc_id, item.equip_qty)}>
                      <Text style={item.approval_status !== 'A' || item.active_status_id == 'DISC' ? styles.btn_tran_txt_dis : styles.btn_tran_txt}>{I18n.t("edit")}</Text>
                    </TouchableOpacity>
                    ) : null}
                     {item.approval_status != "P" ? (
                    <TouchableOpacity style={item.approval_status !== 'A' || item.active_status_id == 'DISC' ? styles.btn_tran_dis : styles.btn_tran} disabled={item.approval_status !== 'A' || item.active_status_id == 'DISC'} onPress={() => this.goToAdvExtendPage(item.advert_id)}>
                      <Text style={item.approval_status !== 'A' || item.active_status_id == 'DISC' ? styles.btn_tran_txt_dis : styles.btn_tran_txt}>{I18n.t("extend")}</Text>
                    </TouchableOpacity>
                    ) : null}
                    {item.approval_status != "P" ? (
                    <TouchableOpacity style={item.approval_status !== 'A' ? styles.btn_tran_dis : styles.btn_tran} disabled={item.approval_status !== 'A'} onPress={() => this.goToAdvDisconPage(item.advert_id)}>
                      <Text style={item.approval_status !== 'A' ? styles.btn_tran_txt_dis : styles.btn_tran_txt}>{I18n.t("discontinue")}</Text>
                    </TouchableOpacity>
                    ) : null}
                     {item.approval_status != "A" ? (
                    <TouchableOpacity style={item.approval_status !== 'P' ? styles.btn_tran_dis : styles.btn_tran} disabled={item.approval_status !== 'P'} onPress={() => this.onDeletePress(item.advert_id, item.advert_type, item.prodsvc_id)} >
                      <Text style={item.approval_status !== 'P' ? styles.btn_tran_txt_dis : styles.btn_tran_txt}>{I18n.t("delete")}</Text>
                    </TouchableOpacity>
                    ) : null}
                  </View>
                </View>
              </View>
            </View>
          </View>
        );
      })
    );
  }

  ShowAlertWithDelay = () => {
    setTimeout(() => {
      this.getPickerElement();
      this.SearchFunction();
    }, 2000);
  };

  displayAlert = (msg) => {
    setTimeout(() => {
      Alert.alert(msg);
    }, 200)
  };

  componentDidMount() {
    var that = this;

    var date = new Date().getDate();
    var pre_date = new Date().getDate() - 7;
    var pre_month = new Date().getMonth();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();
    var nxt_year = new Date().getFullYear() + 1;

    that.setState({
      //date_cr_fr: year + '-' + month + '-' + date,
      date_max_fr: year + '-' + month + '-' + date,
      date_max_to: nxt_year + '-' + month + '-' + date
    });

    const { navigation } = this.props;
    this.focusListener = navigation.addListener(
      "didFocus",
      () => {
        this.setState(({ uniqueValue }) => ({
          uniqueValue: uniqueValue + 1
        }));
        this.receiveLang();
        this.receiveToken();
        this.ShowAlertWithDelay();
      });
  }

  receiveToken() {
    localstor.retrieveItem("userToken").then(result => {
      if (result !== null) {
        this.setState({ Islogin: true, Token: result });
      } else {
        this.setState({ Token: null, isLogin: false });
      }
    });
  }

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

  componentWillMount() {
    BackHandler.addEventListener(
      "hardwareBackPress",
      this.onBackPress
    );
  }

  componentWillUnmount() {
    this.focusListener.remove();
    BackHandler.removeEventListener(
      "hardwareBackPress",
      this.onBackPress
    );
  }

  onBackPress = () => {
    this.props.navigation.push("MainScreen");
    return true;
  };

  getPickerElement = () => {

    if (this.state.Token !== null) {
      fetch(
        APIUrl.webserviceUrl +
        "/" +
        this.state.Lang +
        "/srchadmaster",
        {
          headers: {
            Authorization: "Bearer" + " " + this.state.Token,
            Accept: "application/json",
            "Content-Type": "application/json"
          }
        }
      )
        .then(response => response.json())
        .then(responseJson => {
          this.setState({
            PickerHolder: responseJson.data
          });
        })
        .catch(error => {
          console.error(error);
        }, 2000);
    }
    else {
      this.props.navigation.push('Login');
    }
  };

  scrollToInitialPosition = () => {
    this.scrollViewRef.scrollTo({ y: 680 });
  };

  SearchBack = () => {
    this.setState({ search: false })
  }

  render() {
    const { navigate } = this.props.navigation;
    return (
      <View>
        <Loader isLoading={this.state.isLoading} />

        <SafeAreaView>
          <ScrollView
            ref={ref => {
              this.scrollViewRef = ref;
            }}
            onLayout={this.scrollToInitialPosition}
          >
            <View style={styles.MainContainer}>
              <View style={styles.topbox}>
                <View style={styles.btncontainer}></View>
                <View style={styles.searchbar}>
                  <Text style={styles.textitem}>
                    {" "}
                    {I18n.t("pro_ser")}
                  </Text>
                  <View style={styles.picker_Style}>
                    <RNPickerSelect
                      placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                      items={this.state.PickerHolder["product"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                      onValueChange={(value) =>
                        this.setState({
                          Pro_Ser: value,
                          search: false
                        })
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
                  <Text style={styles.textitem}>
                    {" "}
                    {I18n.t("app_status")}
                  </Text>
                  <View style={styles.picker_Style}>
                    <RNPickerSelect
                      placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                      items={this.state.PickerHolder["approve_status"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                      onValueChange={(value) =>
                        this.setState({
                          App_stat: value,
                          search: false
                        })
                      }
                      value={this.state.App_stat}
                      ref={(el) => {
                        this.approveStatusPicker = el;
                      }}
                      InputAccessoryView={this.InputAccessoryView}
                      useNativeAndroidPickerStyle={true}
                      Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                      style={{ ...pickerSelectStyles }}
                    />
                  </View>
                  <Text style={styles.textitem}>
                    {" "}
                    {I18n.t("act_status")}
                  </Text>
                  <View style={styles.picker_Style}>
                    <RNPickerSelect
                      placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                      items={[
                        { label: I18n.t("active"), value: 'ACT' },
                        { label: I18n.t("expired"), value: 'EXP' },
                        { label: I18n.t("discon"), value: 'DISC' },
                      ]}
                      onValueChange={(value) =>
                        this.setState({
                          Act_stat: value,
                          search: false
                        })
                      }
                      value={this.state.Act_stat}
                      ref={(el) => {
                        this.activeStatusPicker = el;
                      }}
                      InputAccessoryView={this.InputAccessoryView}
                      useNativeAndroidPickerStyle={true}
                      Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                      style={{ ...pickerSelectStyles }}
                    />
                  </View>
                  <Text style={styles.textitem}>
                    {" "}
                    {I18n.t("created")}:-
                  </Text>
                  <View style={{ flexDirection: 'row' }}>
                    <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("from")}</Text>
                    <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("to")}</Text>
                  </View>
                  <View style={{ flexDirection: 'row' }}>
                    <DatePicker
                      style={[styles.txtinput_date, { width: '50%', marginRight: 5 }]}
                      date={this.state.date_cr_fr} //initial date from state
                      mode="date" //The enum of date, datetime and time
                      placeholder={I18n.t("sel_date")}
                      format="YYYY-MM-DD"
                      minDate="2017-01-01"
                      maxDate={this.state.date_max_fr}
                      confirmBtnText="Confirm"
                      cancelBtnText="Cancel"
                      customStyles={{
                        dateIcon: {
                          position: "absolute",
                          left: 0,
                          top: 4,
                          marginLeft: 10
                        },
                        dateInput: {
                          borderColor: COLOR.PRIMARY,
                          color: "#696969",
                          borderWidth: 2,
                          flex: 1,
                          height: 50,
                          justifyContent: "center",
                          borderRadius: 8,
                          marginLeft: -4,
                          marginRight: -20
                        },
                        dateText: {
                          color: "#696969",
                        }
                      }}
                      onDateChange={(date_cr_fr) => {
                        this.setState({ date_cr_fr: date_cr_fr, search: false });
                      }}
                    />
                    <DatePicker
                      style={[styles.txtinput_date, { width: '50%', marginLeft: 5 }]}
                      date={this.state.date_cr_to} //initial date from state
                      mode="date" //The enum of date, datetime and time
                      placeholder={I18n.t("sel_date")}
                      format="YYYY-MM-DD"
                      minDate="2017-01-01"
                      maxDate={this.state.date_max_fr}
                      confirmBtnText="Confirm"
                      cancelBtnText="Cancel"
                      customStyles={{
                        dateIcon: {
                          position: "absolute",
                          left: 0,
                          top: 4,
                          marginLeft: 10
                        },
                        dateInput: {
                          borderColor: COLOR.PRIMARY,
                          color: "#696969",
                          borderWidth: 2,
                          flex: 1,
                          height: 50,
                          justifyContent: "center",
                          borderRadius: 8,
                          marginLeft: -4,
                          marginRight: -20
                        },
                        dateText: {
                          color: "#696969",
                        }
                      }}
                      onDateChange={(date_cr_to) => {
                        this.setState({ date_cr_to: date_cr_to, search: false });
                      }}
                    />
                  </View>
                  <Text style={styles.textitem}>
                    {" "}
                    {I18n.t("expired")}:-
                  </Text>
                  <View style={{ flexDirection: 'row' }}>
                    <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("from")}</Text>
                    <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("to")}</Text>
                  </View>
                  <View style={{ flexDirection: 'row' }}>
                    <DatePicker
                      style={[styles.txtinput_date, { width: '50%', marginRight: 5 }]}
                      date={this.state.date_ex_fr} //initial date from state
                      mode="date" //The enum of date, datetime and time
                      placeholder={I18n.t("sel_date")}
                      format="YYYY-MM-DD"
                      minDate="2017-01-01"
                      maxDate={this.state.date_max_fr}
                      confirmBtnText="Confirm"
                      cancelBtnText="Cancel"
                      customStyles={{
                        dateIcon: {
                          position: "absolute",
                          left: 0,
                          top: 4,
                          marginLeft: 10
                        },
                        dateInput: {
                          borderColor: COLOR.PRIMARY,
                          color: "#696969",
                          borderWidth: 2,
                          flex: 1,
                          height: 50,
                          justifyContent: "center",
                          borderRadius: 8,
                          marginLeft: -4,
                          marginRight: -20
                        },
                        dateText: {
                          color: "#696969",
                        }
                      }}
                      onDateChange={(date_ex_fr) => {
                        this.setState({ date_ex_fr: date_ex_fr, search: false });
                      }}
                    />
                    <DatePicker
                      style={[styles.txtinput_date, { width: '50%', marginLeft: 5 }]}
                      date={this.state.date_ex_to} //initial date from state
                      mode="date" //The enum of date, datetime and time
                      placeholder={I18n.t("sel_date")}
                      format="YYYY-MM-DD"
                      minDate="2017-01-01"
                      maxDate={this.state.date_max_fr}
                      confirmBtnText="Confirm"
                      cancelBtnText="Cancel"
                      customStyles={{
                        dateIcon: {
                          position: "absolute",
                          left: 0,
                          top: 4,
                          marginLeft: 10
                        },
                        dateInput: {
                          borderColor: COLOR.PRIMARY,
                          color: "#696969",
                          borderWidth: 2,
                          flex: 1,
                          height: 50,
                          justifyContent: "center",
                          borderRadius: 8,
                          marginLeft: -4,
                          marginRight: -20
                        },
                        dateText: {
                          color: "#696969",
                        }
                      }}
                      onDateChange={(date_ex_to) => {
                        this.setState({ date_ex_to: date_ex_to, search: false });
                      }}
                    />
                  </View>
                  {this.state.search == true ? (<TouchableOpacity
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
                    style={[
                      styles.AllBtn,
                      { marginBottom: "-1%" }
                    ]}
                    onPress={this.SearchFunction}
                  >
                    <Text style={styles.btn_txt}>
                      {I18n.t("search")}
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
        </SafeAreaView>
      </View>
    );
  }
}
