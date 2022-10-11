"use strict";

import moment from 'moment';
import React from "react";
import { Alert, BackHandler, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";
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
      App_stat: "R",
      Act_stat: "",
      isLoading: true,
      PickerHolder: { booking_status: [{ val_id: "", val_des: "Select" }] },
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
      //book_status: "X"
      book_status: ""
    };
  }

  SearchFunction = () => {

    this.setState({ isLoading: true, search: false });

    const { book_status } = this.state;
    const { date_cr_fr } = this.state;
    const { date_cr_to } = this.state;
    console.log(date_cr_fr,date_cr_to);
    if (this.state.Token !== null) {
      fetch(
        APIUrl.webserviceUrl +
        "/" +
        this.state.Lang +
        "/get_my_boooking",
        {
          method: "POST",
          headers: {
            'Authorization': "Bearer" + " " + this.state.Token,
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            booking_status: book_status,
            created_from_date: date_cr_fr,
            created_to_date: date_cr_to
          })
        }
      )
        .then(response => response.json())
        .then(responseJson => {
          if (responseJson.success == true) {
            this.setState({
              // book_status: "",
              AdHolder: responseJson.data,
              search: true,
              isLoading: false
            });

          }
          //  else if (responseJson.message == "Data Not Found") {
          //    this.setState({
          //      AdHolder: [],
          //      isLoading: false,
          //      search: false
          //    });
          //    Alert.alert(
          //      
          //      responseJson.message
          //    );
          //  } 
          else {
            this.setState({
              // Pro_Ser: "",
              AdHolder: [],
              isLoading: false,
              search: false
            });
            this.displayAlert(

              responseJson.message
            );
          }

        })
        .catch(error => {
          this.setState({ error, isLoading: false });
          console.error(error);
        });
    }
    else {
      this.setState({ isLoading: false });
    }

  };

  saveBook_ID(Book_ID) {
    localstor.saveItem('Book_ID', Book_ID);
  }

  goToMyAIFullView = (Book_ID, Status_book, Rat_de, Rat_ai, Role, air_Date) => {
    console.log(Rat_de,Status_book,Role);
    this.saveBook_ID(Book_ID);

    if (Status_book == "X") {
      this.props.navigation.push("MyAIFullView");
    }
    else if (Role == "AI") {

      if (Status_book == "C" && air_Date == "0000-00-00") {
        this.props.navigation.push("AI_Feedback");
      }

    }
    else if (Role == "DE") {
      
      if (Status_book == "C" && Rat_de == '0') {
        this.props.navigation.push("AI_Feedback");
      }
      else if (Status_book == "C" && Rat_de !== '0') {
        console.log('Rat_de');
        this.props.navigation.push("PD_Check");
      }

    }

  }

  AdList = () => {

    return (
      this.state.AdHolder.map((item, key) => {

        // const { cr_date, ex_date } = this.state;
        const cr = moment(item.date_of_advert).format("YYYY-MM-DD");

        return (
          <View>
            <View style={styles.other}>
              <View style={styles.AdTotal}>

                <TouchableOpacity

                  //    <View
                  style={styles.cardViewMyAd}
                  underlayColor="white"
                  key={key}
                  disabled={(item.booking_status !== "X" && item.booking_status !== "C") || item.pd_status !== "X" || (item.role == "AI" && item.ait_rating !== '0')}
                  onPress={() => this.goToMyAIFullView(item.booking_no, item.booking_status, item.de_rating, item.ait_rating, item.role, item.ait_date_offeedback)}
                >
                  <View style={styles.cardcontiner}>

                    {/* <View style={{ width: "35%", marginLeft: '5%' }}> */}
                    <View style={{ width: "40%", marginLeft: '10%' }}>
                      <Text style={styles.buttonText1}>
                        {I18n.t("book_no")}{" "}
                      </Text>
                      <Text style={styles.buttonText1}>
                        {I18n.t("ai_tec")}{" "}
                      </Text>
                      <Text style={styles.buttonText1}>
                        {I18n.t("farmer")}{" "}
                      </Text>
                      <Text style={styles.buttonText1}>
                        {I18n.t("name_cow")}{" "}
                      </Text>
                      <Text style={styles.buttonText1}>
                        {I18n.t("repe_time")}{" "}
                      </Text>
                      <Text
                        numberOfLines={1}
                        style={styles.buttonText1}>
                        {I18n.t("first_date")}{" "}
                      </Text>
                      <Text style={styles.buttonText1}>
                        {I18n.t("cal_date")}{" "}
                      </Text>
                      <Text style={styles.buttonText1}>
                        {I18n.t("pre_")}{" "}
                      </Text>
                      <Text style={styles.buttonText1}>
                        {I18n.t("req_time")}{" "}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.buttonText1}>:   </Text>
                      <Text style={styles.buttonText1}>:   </Text>
                      <Text style={styles.buttonText1}>:   </Text>
                      <Text style={styles.buttonText1}>:   </Text>
                      <Text style={styles.buttonText1}>:   </Text>
                      <Text style={styles.buttonText1}>:   </Text>
                      <Text style={styles.buttonText1}>:   </Text>
                      <Text style={styles.buttonText1}>:   </Text>
                      <Text style={styles.buttonText1}>:   </Text>
                    </View>
                    <View style={{ width: "60%", marginRight: '5%' }}>
                      {/* <View style={{ width: "40%" }}> */}
                      <Text
                        style={styles.buttonText1}
                        value={item.booking_no}
                      >
                        {item.booking_no}
                      </Text>
                      <Text
                        style={styles.buttonText1}
                        value={item.ai_regno}
                      >
                        {item.ai_user_name}
                      </Text>
                      <Text
                        numberOfLines={1}
                        style={styles.buttonText1}
                        value={item.farmer_regno}
                      >
                        {item.farmer_name}
                      </Text>
                      <Text
                        numberOfLines={1}
                        style={styles.buttonText1}
                        value={item.cattle_id}
                      >
                        {item.cattle_name}
                      </Text>
                      <Text
                        style={styles.buttonText1}
                        value={item.ai_times_repeated}
                      >
                        {item.ai_times_repeated}
                      </Text>
                      <Text
                        style={styles.buttonText1}
                        value={item.first_heat_call}
                      >
                        {item.first_heat_call}
                      </Text>
                      <Text
                        style={styles.buttonText1}
                        value={item.last_calving_date}
                      >
                        {item.last_calving_date}
                      </Text>
                      <Text
                        style={styles.buttonText1}
                        value={item.preferred_semen}
                      >
                        {item.semen_desc}
                      </Text>
                      <Text
                        style={styles.buttonText1}
                        value={item.required_at}
                      >
                        {item.required_at}
                      </Text>
                    </View>

                    {/* <View style={{ flexDirection: 'column', width: "20%"}}>
                              <View style={{ marginTop: "30%",flexDirection: 'row', alignItems: 'flex-start'}}> */}

                    {/* <View style={styles.miniAdBoxRow}>
                                {item.detils.map((item1, key) =>
                                    <TouchableOpacity style={styles.miniAdBox} key={key} onPress={() => this.props.navigation.navigate('')}>

                                        <Text style={styles.buttonText1} value={item1.breed_type} key={key}>{item1.breed_type}</Text>

                                    </TouchableOpacity>
                                )}
                            </View> */}
                  </View>
                  {/* <View style={{flexDirection:'row',alignSelf:'flex-end',marginBottom:'2%',marginRight:'3%'}}>
                            <TouchableOpacity style={item.approval_status !== 'A' ? styles.btn_tran_dis : styles.btn_tran} disabled={item.approval_status !== 'A'} onPress={() => this.goToAdvExtendPage(item.advert_id)}>
                              <Text style={item.approval_status !== 'A' ? styles.btn_tran_txt_dis : styles.btn_tran_txt}>{I18n.t("extend")}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={item.approval_status !== 'A' ? styles.btn_tran_dis : styles.btn_tran} disabled={item.approval_status !== 'A'} onPress={() => this.goToAdvDisconPage(item.advert_id)}>
                              <Text style={item.approval_status !== 'A' ? styles.btn_tran_txt_dis : styles.btn_tran_txt}>{I18n.t("discontinue")}</Text>
                            </TouchableOpacity>
                          </View> */}

                  {/* </View> */}
                  <View style={{ flexDirection: 'row', width: "100%", marginLeft: '5%' }}>
                    <View style={{ marginTop: "5%", flexDirection: 'row', alignItems: 'flex-start' }}>
                      <View style={{}}>
                        {item.booking_status == "X" ? (
                          <Text
                            style={styles.labal_pand}
                            value={item.booking_status}
                          >
                            AIT {item.booking_state_desc}
                          </Text>
                        ) : null}
                        {item.booking_status == "E" ? (
                          <Text
                            style={styles.labal_sold}
                            value={item.booking_status}
                          >
                            AIT {item.booking_state_desc}
                          </Text>
                        ) : null}
                        {item.booking_status == "R" ? (
                          <Text
                            style={styles.labal_sold}
                            value={item.booking_status}
                          >
                            AIT {item.booking_state_desc}
                          </Text>
                        ) : null}
                        {item.booking_status == "C" ? (
                          <Text
                            style={styles.labal_avi}
                            value={item.booking_status}
                          >
                            AIT {item.booking_state_desc}
                          </Text>
                        ) : null}
                      </View>
                    </View>
                    {item.booking_status == "C" ? (<View style={{ marginTop: "5%", flexDirection: 'row', alignItems: 'flex-start' }}>
                      <View style={{}}>
                        {(item.pd_status == "X" && item.role == "AI" && item.ait_date_offeedback !== "0000-00-00") ? (
                          <Text
                            style={styles.labal_pand}
                            value={item.pd_status}
                          >
                            PD {I18n.t("pan")}
                          </Text>
                        ) : null}
                        {(item.pd_status == "X" && item.role == "AI" && item.ait_date_offeedback == "0000-00-00") ? (
                          <Text
                            style={styles.labal_pand}
                            value={item.pd_status}
                          >
                            AI {I18n.t("n_rat")}
                          </Text>
                        ) : null}
                        {(item.pd_status == "X" && item.role == "DE" && item.de_rating !== "0") ? (
                          <Text
                            style={styles.labal_pand}
                            value={item.pd_status}
                          >
                            PD {I18n.t("pan")}
                          </Text>
                        ) : null}
                        {(item.pd_status == "X" && item.role == "DE" && item.de_rating == "0") ? (
                          <Text
                            style={styles.labal_pand}
                            value={item.pd_status}
                          >
                            DE {I18n.t("n_rat")}
                          </Text>
                        ) : null}
                        {item.pd_status == "N" ? (
                          <Text
                            style={styles.labal_sold}
                            value={item.pd_status}
                          >
                            PD {I18n.t("n_suc")}
                          </Text>
                        ) : null}
                        {item.pd_status == "S" ? (
                          <Text
                            style={styles.labal_avi}
                            value={item.pd_status}
                          >
                            PD {I18n.t("suc")}
                          </Text>
                        ) : null}
                      </View>
                    </View>) : null}

                    {/* <View style={{alignItems:'stretch', marginLeft:'-20%', marginTop:'5%', flexDirection:'row', height:"10%"}}>
                                <TouchableOpacity style={item.approval_status !== 'A' ? styles.btn_tran_dis : styles.btn_tran  } disabled={item.approval_status !== 'A'} onPress={() => this.goToAdvExtendPage(item.advert_id)}>
                                  <Text style={item.approval_status !== 'A' ? styles.btn_tran_txt_dis : styles.btn_tran_txt}>{I18n.t("extend")}</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={item.approval_status !== 'A' ? styles.btn_tran_dis : styles.btn_tran} disabled={item.approval_status !== 'A'} onPress={() => this.goToAdvDisconPage(item.advert_id)}>
                                  <Text style={item.approval_status !== 'A' ? styles.btn_tran_txt_dis : styles.btn_tran_txt}>{I18n.t("discontinue")}</Text>
                                </TouchableOpacity>
                             </View> */}
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        );
      })
    );
  }
  ShowAlertWithDelay = () => {
    setTimeout(() => {
      // if(this.state.email !== null) {
      //     this.UserLoginFunction2();
      //     setInterval(this.UserLoginFunction2, 20000);
      // }
      this.getPickerElement();
      this.SearchFunction();
      //  console.log(this.state.AdHolder, " 2");
    }, 2000);
  };

  componentDidMount() {

    console.log("hi");
    var that = this;


    //Getting the current date-time with required format and UTC   
    var time = moment()
       
      .utcOffset('+05:30')
      .format(' hh:mm:ss a');


    var date = new Date().getDate();
    var pre_date = new Date().getDate() - 7;
    var pre_month = new Date().getMonth();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();
    var nxt_year = new Date().getFullYear() + 1;
    // var hours = new Date().getHours(); //Current Hours
    // var min = new Date().getMinutes(); //Current Minutes
    // var sec = new Date().getSeconds(); //Current Seconds

    that.setState({
      //Setting the value of the date time
      // time_now: hours+':'+min+':'+ sec,
      // time_now:time,

      // date_ex_to: year +'-'+month+'-'+pre_date,
      date_cr_fr: year + '-' + pre_month + '-' + date,
      date_cr_to: year + '-' + month + '-' + date,
      date_max_fr: year + '-' + month + '-' + date,
      date_max_to: nxt_year + '-' + month + '-' + date
      // date_ex_fr: year +'-'+month+'-'+date,
    });

    const { navigation } = this.props;
    this.focusListener = navigation.addListener(
      "didFocus",
      () => {
        //console.log("didFocus");
        this.setState(({ uniqueValue }) => ({
          uniqueValue: uniqueValue + 1
        }));
        this.setState({ isLoading: true });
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
        "/booking_search_dropdown",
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
            //  isLoading: false,
            PickerHolder: responseJson.data
          });
        })
        .catch(error => {
          //   this.displayAlert(
          //     "No Internet Connection",
          //     " please connect Internet"
          //   );
          console.error(error);
        }, 2000);
    }
    else {
      this.props.navigation.push('Login');
      // this.props.navigation.navigate('Login');
    }
  };

  scrollToInitialPosition = () => {
    this.scrollViewRef.scrollTo({ y: 330 });
  };

  //  isCloseToBottom({
  //    layoutMeasurement,
  //    contentOffset,
  //    contentSize
  //  }) {
  //    return (
  //      layoutMeasurement.height + contentOffset.y >=
  //      contentSize.height - 50
  //    );
  //  }

  SearchBack = () => {
    console.log("back");
    this.setState({ search: false })
  }

  displayAlert = (msg) => {
    setTimeout(() => {
      Alert.alert(msg);
    }, 200)
  }

  render() {
    const { navigate } = this.props.navigation;
    //  const { cr_date } = this.state;
    //  const cr = moment(cr_date).format("YYYY-MM-DD");

    return (
      <SafeAreaView>
        <Loader isLoading={this.state.isLoading} />
        <ScrollView
          ref={ref => {
            this.scrollViewRef = ref;
          }}
          onLayout={this.scrollToInitialPosition}
        //  onMomentumScrollEnd={(s) => {
        //      // scroll animation ended
        //      console.log(s.nativeEvent.contentOffset.x, "x");
        //      console.log(s.nativeEvent.contentOffset.y, "y");
        //  }}
        >

          <View style={styles.mainScreenBox}>
            <Text style={styles.title}>{I18n.t("my_ai")}</Text>

            <View>
              <Text style={styles.textitem}>
                {" "}
                {I18n.t("book_status")}
              </Text>
              <View style={styles.picker_Style}>
                <RNPickerSelect
                  placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                  items={this.state.PickerHolder["booking_status"].map((item, key) => ({ label: item.val_des, value: item.val_id, key: key }))}
                  onValueChange={(value) =>
                    this.setState({
                      book_status: value,
                      search: false
                    })
                  }
                  value={this.state.book_status}
                  ref={(el) => {
                    this.bookingPicker = el;
                  }}
                  InputAccessoryView={this.InputAccessoryView}
                  useNativeAndroidPickerStyle={true}
                  Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                  style={{ ...pickerSelectStyles }}
                />
              </View>
            </View>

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
                // maxDate={this.state.date_max_fr}
                //  androidMode="spinner"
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
                    marginLeft: -5,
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
                // maxDate={this.state.date_max_fr}
                // androidMode="spinner"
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
                    marginLeft: -5,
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

            <TouchableOpacity
              style={styles.AllBtn}
              onPress={this.SearchFunction}
            >
              <Text style={styles.btn_txt}>{I18n.t("submit_btn")}</Text>
            </TouchableOpacity>
            {/* <View>
                          <TouchableOpacity
                            style={styles.AllBtn}
                            onPress={() => this.props.navigation.push("PD_Check")}
                          >
                            <Text style={styles.btn_txt}>PD Check Test</Text>
                          </TouchableOpacity>
                        </View> */}

          </View>

          {this.state.search == true ? (
            <Text style={styles.title}>{I18n.t("my_ai")}</Text>
          ) : null}
          {this.state.search == true ? this.AdList() : null}

        </ScrollView>
      </SafeAreaView>
    );
  }
}