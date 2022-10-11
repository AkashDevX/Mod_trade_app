import { Alert, BackHandler, Keyboard, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import React, { Component } from "react";

import { APIUrl } from '../../api/APIUrl';
import COLOR from "../../styles/Color";
import CheckBox from '@react-native-community/checkbox';
import I18n from "react-native-i18n";
import Icon from 'react-native-vector-icons/Ionicons';
import Loader from '../Loader';
import RNPickerSelect from 'react-native-picker-select';
import { localstor } from '../LocalStore';
import { pickerSelectStyles } from '../../styles/SharedStyles';
import styles from "../../styles/Styles";

class BuyAdFodder extends Component {
    constructor(props) {
        super(props);
        this.state = {
            PickerHolder: { 'product': [{ id: '', value: 'Select' }], 'ad_duration': [{ id: '', value: 'Select' }], 'feed': [{ id: '', value: 'Select' }] },
            checked: false,
            checked1: false,
            checked2: false,
            BarrelsStatus: false,
            BaleStatus: false,
            PolytheneStatus: false,
            Token: null,
            isLoading: true,
            isLogin: false,
            uniqueValue: 0,
            CB: null,
            CB1: null,
            CB2: null,
            per: false,
            Adid_Fod_P: null,
            row_no: null,
            seq_no: null,
            Ad_type: 'BUYER',
            DayFod_P: null,
            FeedRow_0_Fod_P: null,
            FeedRow_1_Fod_P: null,
            FeedRow_2_Fod_P: null,
            Pro_Ser_type: 'FEED_FOD',
            Comments: '',
            Lang: null,
        };
    }

    saveFeedRow_0_Fod_P(FeedRow_0_Fod_P) {
        localstor.saveItem("FeedRow_0_Fod_P", FeedRow_0_Fod_P);
    }
    saveFeedRow_1_Fod_P(FeedRow_1_Fod_P) {
        localstor.saveItem("FeedRow_1_Fod_P", FeedRow_1_Fod_P);
    }
    saveFeedRow_2_Fod_P(FeedRow_2_Fod_P) {
        localstor.saveItem("FeedRow_2_Fod_P", FeedRow_2_Fod_P);
    }
    saveAdid_Fod_P(Adid_Fod_P) {
        localstor.saveItem("Adid_Fod_P", Adid_Fod_P);
    }
    saveRowNoFod_P(RowNoFod_P) {
        localstor.saveItem("RowNoFod_P", RowNoFod_P);
    }
    saveSeqNoFod_P(SeqNoFod_P) {
        localstor.saveItem("SeqNoFod_P", SeqNoFod_P);
    }
    saveDayFod_P(DayFod_P) {
        localstor.saveItem("DayFod_P", DayFod_P);
    }
    saveLang(Sellang) {
        localstor.saveItem('SelLang', Sellang);
    }
    saveTitleFod_P(TitleFod_P) {
        localstor.saveItem("TitleFod_P", TitleFod_P);
    }

    receiveFeedRow_0_Fod_P() {
        localstor.retrieveItem("FeedRow_0_Fod_P").then(result => {
            if (result !== null) {
                this.setState({ FeedRow_0_Fod_P: result });
            } else {
            }
        });
    }
    receiveFeedRow_1_Fod_P() {
        localstor.retrieveItem("FeedRow_1_Fod_P").then(result => {
            if (result !== null) {
                this.setState({ FeedRow_1_Fod_P: result });
            } else {
            }
        });
    }
    receiveFeedRow_2_Fod_P() {
        localstor.retrieveItem("FeedRow_2_Fod_P").then(result => {
            if (result !== null) {
                this.setState({ FeedRow_2_Fod_P: result });
            } else {
            }
        });
    }
    receiveDayFod_P() {
        localstor.retrieveItem("DayFod_P").then(result => {
            if (result !== null) {
                this.setState({ DayFod_P: result });
            } else {
            }
        });
    }
    receiveAdid_Fod_P() {
        localstor.retrieveItem("Adid_Fod_P").then(result => {
            if (result !== null) {
                this.setState({ Adid_Fod_P: result });
            } else {
            }
        });
    }
    receiveRowNoFod_P() {
        localstor.retrieveItem("RowNoFod_P").then(result => {
            if (result !== null) {
                this.setState({ row_no: result });
            } else {
            }
        });
    }
    receiveSeqNoFod_P() {
        localstor.retrieveItem("SeqNoFod_P").then(result => {
            if (result !== null) {
                this.setState({ seq_no: result });
            } else {
            }
        });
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

    receiveTitleFod_P() {
        localstor.retrieveItem("TitleFod_P").then(result => {
            if (result !== null) {
                this.setState({ Ad_Title_P: result });
            } else {
            }
        });
    }

    removeFeedRow_0_Fod_P(e) {
        e.preventDefault();
        localstor.removeItem('FeedRow_0_Fod_P');
    }
    removeFeedRow_1_Fod_P(e) {
        e.preventDefault();
        localstor.removeItem('FeedRow_1_Fod_P');
    }
    removeFeedRow_2_Fod_P(e) {
        e.preventDefault();
        localstor.removeItem('FeedRow_2_Fod_P');
    }
    removeDayFod_P(e) {
        e.preventDefault();
        localstor.removeItem('DayFod_P');
    }
    removeAdid_Fod_P(e) {
        e.preventDefault();
        localstor.removeItem('Adid_Fod_P');
    }
    removeRowNoFod_P(e) {
        e.preventDefault();
        localstor.removeItem('RowNoFod_P');
    }
    removeSeqNoFod_P(e) {
        e.preventDefault();
        localstor.removeItem('SeqNoFod_P');
    }
    removeTitleFod_P(e) {
        e.preventDefault();
        localstor.removeItem('TitleFod_P');
    }

    getPickerElement = () => {

        if (this.state.Token !== null) {

            fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/dpdwn_feed_ad", {
                headers: {
                    Authorization: "Bearer" + " " + this.state.Token,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            }).then((response) => response.json())
                .then((responseJson) => {
                    this.setState({ isLoading: false, PickerHolder: responseJson.data });
                }).catch((error) => {
                    console.error(error);
                }, 5000);
        }
        else {
            this.props.navigation.navigate('Login');
        }
    }

    SubmitFunctionYes = () => {

        const { Ad_type } = this.state;
        const { DayFod_P } = this.state;
        const { Pro_Ser_type } = this.state;
        const { Ad_Title_P } = this.state;
        const { Adid_Fod_P } = this.state;
        const { feedType } = this.state;
        const { Comments } = this.state;
        const { CB } = this.state;
        const { CB1 } = this.state;
        const { CB2 } = this.state;
        const { quan_brl } = this.state;
        const { quan_bale } = this.state;
        const { quan_pb } = this.state;
        let a = {};
        let i = 0;

        if (CB !== null) {
            a['r' + i] = {
                pack_type: CB,
                qty_kg: quan_brl
            };
            i++;
        }
        if (CB1 !== null) {
            a['r' + i] = {
                pack_type: CB1,
                qty_kg: quan_bale
            };
            i++;
        }

        if (CB2 !== null) {
            a['r' + i] = {
                pack_type: CB2,
                qty_kg: quan_pb
            };
            i++;
        }

        if (a.r0 == null) {
            Alert.alert(I18n.t("alrt_pax"));
            return false;
        }
        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/silafodd_purch_adsave", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({

                advert_type: Ad_type,
                advert_duration: DayFod_P,
                prodsvc_id: Pro_Ser_type,
                title: Ad_Title_P,
                advert_id: Adid_Fod_P,
                feed_details: {
                    feed_type: feedType,
                    comments: Comments,
                    packaging: a
                }

            })
        })
            .then(response => response.json())
            .then(responseJson => {
                console.log(responseJson);
                if (
                    responseJson.success == true
                ) {
                    this.setState({
                    });
                    this.saveDayFod_P(this.state.DayFod_P);
                    this.saveTitleFod_P(this.state.Ad_Title_P);
                    this.saveAdid_Fod_P(responseJson.data.advert_id.advert_id);
                    this.saveRowNoFod_P(responseJson.data.feed_purch_row);
                    this.saveSeqNoFod_P(responseJson.data.craetd_feed_seq + 1);
                    Alert.alert(responseJson.message);
                    this.props.navigation.goBack();
                    this.props.navigation.push("BuyAdFodder");
                    Keyboard.dismiss();
                } else {
                    if (responseJson.errors.advert_type) {
                        Alert.alert(

                            responseJson.errors.advert_type.toString()
                        );
                    } else if (responseJson.errors.advert_duration) {
                        Alert.alert(

                            responseJson.errors.advert_duration.toString()
                        );
                    } else if (responseJson.errors.prodsvc_id) {
                        Alert.alert(

                            responseJson.errors.prodsvc_id.toString()
                        );
                    }
                    else if (responseJson.errors.feed_details.feed_type) {
                        Alert.alert(

                            responseJson.errors.feed_details.feed_type.toString()
                        );
                    }

                    else if (responseJson.errors.feed_details.packaging) {

                        for (let key in responseJson.errors.feed_details.packaging) {

                            Alert.alert(responseJson.errors.feed_details.packaging[`${key}`].qty_kg.toString());

                        }

                    }
                    else {
                        Alert.alert(I18n.t("alrt_req_fied"));
                    }
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionCreateNew = () => {
        this.props.navigation.goBack();
        this.props.navigation.push('BuyAdFodder');
    }

    SubmitFunctionNo = (e) => {

        const { Ad_type } = this.state;
        const { DayFod_P } = this.state;
        const { Pro_Ser_type } = this.state;
        const { Adid_Fod_P } = this.state;
        const { feedType } = this.state;
        const { Comments } = this.state;
        const { Ad_Title_P } = this.state;
        const { CB } = this.state;
        const { CB1 } = this.state;
        const { CB2 } = this.state;
        const { quan_brl } = this.state;
        const { quan_bale } = this.state;
        const { quan_pb } = this.state;
        let a = {};
        let i = 0;

        if (CB !== null) {
            a['r' + i] = {
                pack_type: CB,
                qty_kg: quan_brl
            };
            i++;
        }
        if (CB1 !== null) {
            a['r' + i] = {
                pack_type: CB1,
                qty_kg: quan_bale
            };
            i++;
        }

        if (CB2 !== null) {
            a['r' + i] = {
                pack_type: CB2,
                qty_kg: quan_pb
            };
            i++;
        }

        if (a.r0 == null) {
            Alert.alert(I18n.t("alrt_pax"));
            return false;
        }
        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/silafodd_purch_adsave", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                advert_type: Ad_type,
                advert_duration: DayFod_P,
                prodsvc_id: Pro_Ser_type,
                advert_id: Adid_Fod_P,
                title: Ad_Title_P,
                feed_details: {
                    feed_type: feedType,
                    comments: Comments,
                    packaging: a
                }
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                console.log(responseJson);
                if (
                    responseJson.success == true
                ) {
                    this.setState({
                        per: true
                    });

                    this.removeAdid_Fod_P(e);
                    this.removeTitleFod_P(e);
                    this.removeSeqNoFod_P(e);
                    this.removeRowNoFod_P(e);
                    this.removeFeedRow_0_Fod_P(e);
                    this.removeFeedRow_1_Fod_P(e);
                    this.removeFeedRow_2_Fod_P(e);
                    this.removeDayFod_P(e);

                    Alert.alert(responseJson.message);
                    this.props.navigation.goBack();
                    this.props.navigation.push("MainScreen");
                    Keyboard.dismiss();
                } else {
                    if (responseJson.errors.advert_type) {
                        Alert.alert(responseJson.errors.advert_type.toString());

                    } else if (responseJson.errors.advert_duration) {
                        Alert.alert(responseJson.errors.advert_duration.toString());

                    } else if (responseJson.errors.title) {
                        Alert.alert(responseJson.errors.title.toString());

                    } else if (responseJson.errors.prodsvc_id) {
                        Alert.alert(responseJson.errors.prodsvc_id.toString());
                    }
                    else if (responseJson.errors.feed_details.feed_type) {
                        Alert.alert(

                            responseJson.errors.feed_details.feed_type.toString()
                        );
                    } else if (responseJson.errors.feed_details.title) {
                        Alert.alert(

                            responseJson.errors.feed_details.title.toString()
                        );
                    }

                    else if (responseJson.errors.feed_details.packaging) {

                        for (let key in responseJson.errors.feed_details.packaging) {

                            Alert.alert(responseJson.errors.feed_details.packaging[`${key}`].qty_kg.toString());

                        }

                    }
                    else {
                        Alert.alert(I18n.t("alrt_req_fied"));
                    }
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionPre = () => {

        const { row_no } = this.state;
        const { seq_no } = this.state;
        const { Pro_Ser_type } = this.state;

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/pre_purch_feed_load", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                purch_row_no: row_no,
                seq_no: seq_no,
                prodsvc_id: Pro_Ser_type
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (responseJson.success == true) {

                    console.log(responseJson);
                    console.log(responseJson.data.length + " length");
                    this.setState({

                        feedType: responseJson.data[0].feed_type,
                        Comments: responseJson.data[0].comments

                    });

                    if (responseJson.data.length == 1) {
                        this.setState({
                            CB: null,
                            quan_brl: null,
                            checked: false,
                            BarrelsStatus: false,
                            CB1: null,
                            quan_bale: null,
                            checked1: false,
                            BaleStatus: false,
                            CB2: null,
                            quan_pb: null,
                            checked2: false,
                            PolytheneStatus: false

                        });

                        if (responseJson.data[0].packaging == 'BRL') {
                            this.setState({
                                CB: responseJson.data[0].packaging,
                                quan_brl: responseJson.data[0].qty_kg,
                                checked: true,
                                BarrelsStatus: true

                            });
                            this.saveFeedRow_0_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_1_Fod_P(0);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_2_Fod_P(0);
                            this.receiveFeedRow_2_Fod_P();
                        }

                        else if (responseJson.data[0].packaging == 'BAL') {
                            this.setState({
                                CB1: responseJson.data[0].packaging,
                                quan_bale: responseJson.data[0].qty_kg,
                                checked1: true,
                                BaleStatus: true

                            });
                            this.saveFeedRow_1_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_0_Fod_P(0);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_2_Fod_P(0);
                            this.receiveFeedRow_2_Fod_P();
                        }

                        else if (responseJson.data[0].packaging == 'PB') {
                            this.setState({
                                CB2: responseJson.data[0].packaging,
                                quan_pb: responseJson.data[0].qty_kg,
                                checked2: true,
                                PolytheneStatus: true

                            });
                            this.saveFeedRow_2_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_2_Fod_P();
                            this.saveFeedRow_1_Fod_P(0);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_0_Fod_P(0);
                            this.receiveFeedRow_0_Fod_P();
                        }
                    }
                    else if (responseJson.data.length == 2) {
                        this.setState({
                            CB: null,
                            quan_brl: null,
                            checked: false,
                            BarrelsStatus: false,
                            CB1: null,
                            quan_bale: null,
                            checked1: false,
                            BaleStatus: false,
                            CB2: null,
                            quan_pb: null,
                            checked2: false,
                            PolytheneStatus: false

                        });

                        if (responseJson.data[0].packaging == 'BRL') {
                            this.setState({
                                CB: responseJson.data[0].packaging,
                                quan_brl: responseJson.data[0].qty_kg,
                                checked: true,
                                BarrelsStatus: true

                            });
                            this.saveFeedRow_0_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_1_Fod_P(0);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_2_Fod_P(0);
                            this.receiveFeedRow_2_Fod_P();

                            if (responseJson.data[1].packaging == 'BAL') {
                                this.setState({
                                    CB1: responseJson.data[1].packaging,
                                    quan_bale: responseJson.data[1].qty_kg,
                                    checked1: true,
                                    BaleStatus: true
                                });
                                this.saveFeedRow_1_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_1_Fod_P();
                                this.saveFeedRow_2_Fod_P(0);
                                this.receiveFeedRow_2_Fod_P();
                            }
                            else {
                                this.setState({
                                    CB2: responseJson.data[1].packaging,
                                    quan_pb: responseJson.data[1].qty_kg,
                                    checked2: true,
                                    PolytheneStatus: true

                                });
                                this.saveFeedRow_2_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_2_Fod_P();
                                this.saveFeedRow_1_Fod_P(0);
                                this.receiveFeedRow_1_Fod_P();
                            }
                        }

                        else if (responseJson.data[0].packaging == 'BAL') {
                            this.setState({
                                CB1: responseJson.data[0].packaging,
                                quan_bale: responseJson.data[0].qty_kg,
                                checked1: true,
                                BaleStatus: true
                            });
                            this.saveFeedRow_1_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_0_Fod_P(0);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_2_Fod_P(0);
                            this.receiveFeedRow_2_Fod_P();

                            if (responseJson.data[1].packaging == 'PB') {
                                this.setState({
                                    CB2: responseJson.data[1].packaging,
                                    quan_pb: responseJson.data[1].qty_kg,
                                    checked2: true,
                                    PolytheneStatus: true

                                });
                                this.saveFeedRow_2_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_2_Fod_P();
                                this.saveFeedRow_0_Fod_P(0);
                                this.receiveFeedRow_0_Fod_P();
                            }
                            else {
                                this.setState({
                                    CB: responseJson.data[1].packaging,
                                    quan_brl: responseJson.data[1].qty_kg,
                                    checked: true,
                                    BarrelsStatus: true

                                });
                                this.saveFeedRow_0_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_0_Fod_P();
                                this.saveFeedRow_2_Fod_P(0);
                                this.receiveFeedRow_2_Fod_P();
                            }
                        }
                        if (responseJson.data[0].packaging == 'PB') {
                            this.setState({
                                CB2: responseJson.data[0].packaging,
                                quan_pb: responseJson.data[0].qty_kg,
                                checked2: true,
                                PolytheneStatus: true

                            });
                            this.saveFeedRow_2_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_2_Fod_P();
                            this.saveFeedRow_0_Fod_P(0);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_1_Fod_P(0);
                            this.receiveFeedRow_1_Fod_P();

                            if (responseJson.data[1].packaging == 'BAL') {
                                this.setState({
                                    CB1: responseJson.data[1].packaging,
                                    quan_bale: responseJson.data[1].qty_kg,
                                    checked1: true,
                                    BaleStatus: true
                                });
                                this.saveFeedRow_1_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_1_Fod_P();
                                this.saveFeedRow_0_Fod_P(0);
                                this.receiveFeedRow_0_Fod_P();
                            }
                            else {
                                this.setState({
                                    CB: responseJson.data[1].packaging,
                                    quan_brl: responseJson.data[1].qty_kg,
                                    checked: true,
                                    BarrelsStatus: true

                                });
                                this.saveFeedRow_0_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_0_Fod_P();
                                this.saveFeedRow_1_Fod_P(0);
                                this.receiveFeedRow_1_Fod_P();
                            }
                        }


                    }

                    else if (responseJson.data.length == 3) {
                        this.setState({
                            CB: null,
                            quan_brl: null,
                            checked: false,
                            BarrelsStatus: false,
                            CB1: null,
                            quan_bale: null,
                            checked1: false,
                            BaleStatus: false,
                            CB2: null,
                            quan_pb: null,
                            checked2: false,
                            PolytheneStatus: false

                        });

                        if (responseJson.data[0].packaging == 'BRL') {
                            this.setState({
                                CB: responseJson.data[0].packaging,
                                quan_brl: responseJson.data[0].qty_kg,
                                checked: true,
                                BarrelsStatus: true,

                                // edited one 
                                CB1: responseJson.data[1].packaging,
                                quan_bale: responseJson.data[1].qty_kg,
                                checked1: true,
                                BaleStatus: true,
                                CB2: responseJson.data[2].packaging,
                                quan_pb: responseJson.data[2].qty_kg,
                                checked2: true,
                                PolytheneStatus: true

                            });
                            this.saveFeedRow_0_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_0_Fod_P();
                        }
                        if (responseJson.data[1].packaging == 'BAL') {
                            this.setState({
                                CB1: responseJson.data[1].packaging,
                                quan_bale: responseJson.data[1].qty_kg,
                                checked1: true,
                                BaleStatus: true

                            });
                            this.saveFeedRow_1_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                            this.receiveFeedRow_1_Fod_P();
                        }
                        if (responseJson.data[2].packaging == 'PB') {
                            this.setState({
                                CB2: responseJson.data[2].packaging,
                                quan_pb: responseJson.data[2].qty_kg,
                                checked2: true,
                                PolytheneStatus: true

                            });
                            this.saveFeedRow_2_Fod_P(responseJson.data[2].slgpurch_feed_rowno);
                            this.receiveFeedRow_2_Fod_P();
                        }

                    }
                    Alert.alert(responseJson.message);

                    this.saveSeqNoFod_P(responseJson.data[0].seq_no);
                    this.receiveSeqNoFod_P();
                    Keyboard.dismiss();
                } else {
                    Alert.alert(responseJson.message);
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionNxt = () => {

        const { row_no } = this.state;
        const { seq_no } = this.state;
        const { Pro_Ser_type } = this.state;

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/next_purch_feed_load", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                purch_row_no: row_no,
                seq_no: seq_no,
                prodsvc_id: Pro_Ser_type
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (responseJson.success == true) {

                    console.log(responseJson);
                    console.log(responseJson.data.length + " length");
                    this.setState({

                        feedType: responseJson.data[0].feed_type,
                        Comments: responseJson.data[0].comments

                    });

                    if (responseJson.data.length == 1) {
                        this.setState({
                            CB: null,
                            quan_brl: null,
                            checked: false,
                            BarrelsStatus: false,
                            CB1: null,
                            quan_bale: null,
                            checked1: false,
                            BaleStatus: false,
                            CB2: null,
                            quan_pb: null,
                            checked2: false,
                            PolytheneStatus: false

                        });

                        if (responseJson.data[0].packaging == 'BRL') {
                            this.setState({
                                CB: responseJson.data[0].packaging,
                                quan_brl: responseJson.data[0].qty_kg,
                                checked: true,
                                BarrelsStatus: true

                            });
                            this.saveFeedRow_0_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_1_Fod_P(0);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_2_Fod_P(0);
                            this.receiveFeedRow_2_Fod_P();
                        }

                        else if (responseJson.data[0].packaging == 'BAL') {
                            this.setState({
                                CB1: responseJson.data[0].packaging,
                                quan_bale: responseJson.data[0].qty_kg,
                                checked1: true,
                                BaleStatus: true

                            });
                            this.saveFeedRow_1_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_0_Fod_P(0);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_2_Fod_P(0);
                            this.receiveFeedRow_2_Fod_P();
                        }

                        else if (responseJson.data[0].packaging == 'PB') {
                            this.setState({
                                CB2: responseJson.data[0].packaging,
                                quan_pb: responseJson.data[0].qty_kg,
                                checked2: true,
                                PolytheneStatus: true

                            });
                            this.saveFeedRow_2_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_2_Fod_P();
                            this.saveFeedRow_1_Fod_P(0);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_0_Fod_P(0);
                            this.receiveFeedRow_0_Fod_P();
                        }
                    }
                    else if (responseJson.data.length == 2) {
                        this.setState({
                            CB: null,
                            quan_brl: null,
                            checked: false,
                            BarrelsStatus: false,
                            CB1: null,
                            quan_bale: null,
                            checked1: false,
                            BaleStatus: false,
                            CB2: null,
                            quan_pb: null,
                            checked2: false,
                            PolytheneStatus: false

                        });

                        if (responseJson.data[0].packaging == 'BRL') {
                            this.setState({
                                CB: responseJson.data[0].packaging,
                                quan_brl: responseJson.data[0].qty_kg,
                                checked: true,
                                BarrelsStatus: true

                            });
                            this.saveFeedRow_0_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_1_Fod_P(0);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_2_Fod_P(0);
                            this.receiveFeedRow_2_Fod_P();

                            if (responseJson.data[1].packaging == 'BAL') {
                                this.setState({
                                    CB1: responseJson.data[1].packaging,
                                    quan_bale: responseJson.data[1].qty_kg,
                                    checked1: true,
                                    BaleStatus: true
                                });
                                this.saveFeedRow_1_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_1_Fod_P();
                                this.saveFeedRow_2_Fod_P(0);
                                this.receiveFeedRow_2_Fod_P();
                            }
                            else {
                                this.setState({
                                    CB2: responseJson.data[1].packaging,
                                    quan_pb: responseJson.data[1].qty_kg,
                                    checked2: true,
                                    PolytheneStatus: true

                                });
                                this.saveFeedRow_2_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_2_Fod_P();
                                this.saveFeedRow_1_Fod_P(0);
                                this.receiveFeedRow_1_Fod_P();
                            }
                        }

                        else if (responseJson.data[0].packaging == 'BAL') {
                            this.setState({
                                CB1: responseJson.data[0].packaging,
                                quan_bale: responseJson.data[0].qty_kg,
                                checked1: true,
                                BaleStatus: true
                            });
                            this.saveFeedRow_1_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_0_Fod_P(0);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_2_Fod_P(0);
                            this.receiveFeedRow_2_Fod_P();

                            if (responseJson.data[1].packaging == 'PB') {
                                this.setState({
                                    CB2: responseJson.data[1].packaging,
                                    quan_pb: responseJson.data[1].qty_kg,
                                    checked2: true,
                                    PolytheneStatus: true

                                });
                                this.saveFeedRow_2_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_2_Fod_P();
                                this.saveFeedRow_0_Fod_P(0);
                                this.receiveFeedRow_0_Fod_P();
                            }
                            else {
                                this.setState({
                                    CB: responseJson.data[1].packaging,
                                    quan_brl: responseJson.data[1].qty_kg,
                                    checked: true,
                                    BarrelsStatus: true

                                });
                                this.saveFeedRow_0_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_0_Fod_P();
                                this.saveFeedRow_2_Fod_P(0);
                                this.receiveFeedRow_2_Fod_P();
                            }
                        }
                        if (responseJson.data[0].packaging == 'PB') {
                            this.setState({
                                CB2: responseJson.data[0].packaging,
                                quan_pb: responseJson.data[0].qty_kg,
                                checked2: true,
                                PolytheneStatus: true

                            });
                            this.saveFeedRow_2_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_2_Fod_P();
                            this.saveFeedRow_0_Fod_P(0);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_1_Fod_P(0);
                            this.receiveFeedRow_1_Fod_P();

                            if (responseJson.data[1].packaging == 'BAL') {
                                this.setState({
                                    CB1: responseJson.data[1].packaging,
                                    quan_bale: responseJson.data[1].qty_kg,
                                    checked1: true,
                                    BaleStatus: true
                                });
                                this.saveFeedRow_1_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_1_Fod_P();
                                this.saveFeedRow_0_Fod_P(0);
                                this.receiveFeedRow_0_Fod_P();
                            }
                            else {
                                this.setState({
                                    CB: responseJson.data[1].packaging,
                                    quan_brl: responseJson.data[1].qty_kg,
                                    checked: true,
                                    BarrelsStatus: true

                                });
                                this.saveFeedRow_0_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_0_Fod_P();
                                this.saveFeedRow_1_Fod_P(0);
                                this.receiveFeedRow_1_Fod_P();
                            }
                        }


                    }

                    else if (responseJson.data.length == 3) {
                        this.setState({
                            CB: null,
                            quan_brl: null,
                            checked: false,
                            BarrelsStatus: false,
                            CB1: null,
                            quan_bale: null,
                            checked1: false,
                            BaleStatus: false,
                            CB2: null,
                            quan_pb: null,
                            checked2: false,
                            PolytheneStatus: false

                        });

                        if (responseJson.data[0].packaging == 'BRL') {
                            this.setState({
                                CB: responseJson.data[0].packaging,
                                quan_brl: responseJson.data[0].qty_kg,
                                checked: true,
                                BarrelsStatus: true,

                                // edited one 
                                CB1: responseJson.data[1].packaging,
                                quan_bale: responseJson.data[1].qty_kg,
                                checked1: true,
                                BaleStatus: true,
                                CB2: responseJson.data[2].packaging,
                                quan_pb: responseJson.data[2].qty_kg,
                                checked2: true,
                                PolytheneStatus: true

                            });
                            this.saveFeedRow_0_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_0_Fod_P();
                        }
                        if (responseJson.data[1].packaging == 'BAL') {
                            this.setState({
                                CB1: responseJson.data[1].packaging,
                                quan_bale: responseJson.data[1].qty_kg,
                                checked1: true,
                                BaleStatus: true

                            });
                            this.saveFeedRow_1_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                            this.receiveFeedRow_1_Fod_P();
                        }
                        if (responseJson.data[2].packaging == 'PB') {
                            this.setState({
                                CB2: responseJson.data[2].packaging,
                                quan_pb: responseJson.data[2].qty_kg,
                                checked2: true,
                                PolytheneStatus: true

                            });
                            this.saveFeedRow_2_Fod_P(responseJson.data[2].slgpurch_feed_rowno);
                            this.receiveFeedRow_2_Fod_P();
                        }

                    }
                    Alert.alert(responseJson.message);

                    this.saveSeqNoFod_P(responseJson.data[0].seq_no);
                    this.receiveSeqNoFod_P();
                    Keyboard.dismiss();
                } else {
                    this.saveSeqNoFod_P(seq_no + 1);
                    this.receiveSeqNoFod_P();
                    this.props.navigation.goBack();
                    this.props.navigation.push("BuyAdFodder");
                    Alert.alert(responseJson.message);
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionUpdate = () => {

        const { Pro_Ser_type } = this.state;
        const { Adid_Fod_P } = this.state;
        const { row_no } = this.state;
        const { seq_no } = this.state;
        const { feedType } = this.state;
        const { FeedRow_0_Fod_P } = this.state;
        const { FeedRow_1_Fod_P } = this.state;
        const { FeedRow_2_Fod_P } = this.state;
        const { Comments } = this.state;
        const { CB } = this.state;
        const { CB1 } = this.state;
        const { CB2 } = this.state;
        const { quan_brl } = this.state;
        const { quan_bale } = this.state;
        const { quan_pb } = this.state;
        let a = {};
        let i = 0;

        if (CB !== null) {
            a['r' + i] = {
                feed_row_no: FeedRow_0_Fod_P,
                pack_type: CB,
                qty_kg: quan_brl
            };
            i++;
        }
        if (CB1 !== null) {
            a['r' + i] = {
                feed_row_no: FeedRow_1_Fod_P,
                pack_type: CB1,
                qty_kg: quan_bale
            };
            i++;
        }

        if (CB2 !== null) {
            a['r' + i] = {
                feed_row_no: FeedRow_2_Fod_P,
                pack_type: CB2,
                qty_kg: quan_pb
            };
            i++;
        }

        if (a.r0 == null) {
            Alert.alert(I18n.t("alrt_pax"));
            return false;
        }

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/update_feed_purchad", {
            method: "PUT",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({

                advert_type: Ad_type,
                purch_row_no: row_no,
                prodsvc_id: Pro_Ser_type,
                advert_id: Adid_Fod_P,
                pack_type:responseJson.data,
                feed_details: {
                    seq_no: seq_no,
                    feed_type: feedType,
                    comments: Comments,
                    packaging: a
                }
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (responseJson.success == true) {
                    Alert.alert(responseJson.message);
                    this.SubmitFunctionNextForUpdate();
                    Keyboard.dismiss();
                }
                else if (responseJson.errors.feed_details.feed_type) {
                    Alert.alert(

                        responseJson.errors.feed_details.feed_type.toString()
                    );
                }

                else if (responseJson.errors.feed_details.packaging) {

                    for (let key in responseJson.errors.feed_details.packaging) {

                        Alert.alert(responseJson.errors.feed_details.packaging[`${key}`].qty_kg.toString());

                    }

                }
                else {
                    Alert.alert(responseJson.message);
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionNextForUpdate = () => {

        const { row_no } = this.state;
        const { seq_no } = this.state;
        const { Pro_Ser_type } = this.state;

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/next_purch_feed_load", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                purch_row_no: row_no,
                seq_no: seq_no,
                prodsvc_id: Pro_Ser_type
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (responseJson.success == true) {

                    console.log(responseJson);
                    console.log(responseJson.data.length + " length");
                    this.setState({

                        feedType: responseJson.data[0].feed_type,
                        Comments: responseJson.data[0].comments

                    });

                    if (responseJson.data.length == 1) {
                        this.setState({
                            CB: null,
                            quan_brl: null,
                            checked: false,
                            BarrelsStatus: false,
                            CB1: null,
                            quan_bale: null,
                            checked1: false,
                            BaleStatus: false,
                            CB2: null,
                            quan_pb: null,
                            checked2: false,
                            PolytheneStatus: false

                        });

                        if (responseJson.data[0].packaging == 'BRL') {
                            this.setState({
                                CB: responseJson.data[0].packaging,
                                quan_brl: responseJson.data[0].qty_kg,
                                checked: true,
                                BarrelsStatus: true

                            });
                            this.saveFeedRow_0_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_1_Fod_P(0);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_2_Fod_P(0);
                            this.receiveFeedRow_2_Fod_P();
                        }

                        else if (responseJson.data[0].packaging == 'BAL') {
                            this.setState({
                                CB1: responseJson.data[0].packaging,
                                quan_bale: responseJson.data[0].qty_kg,
                                checked1: true,
                                BaleStatus: true

                            });
                            this.saveFeedRow_1_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_0_Fod_P(0);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_2_Fod_P(0);
                            this.receiveFeedRow_2_Fod_P();
                        }

                        else if (responseJson.data[0].packaging == 'PB') {
                            this.setState({
                                CB2: responseJson.data[0].packaging,
                                quan_pb: responseJson.data[0].qty_kg,
                                checked2: true,
                                PolytheneStatus: true

                            });
                            this.saveFeedRow_2_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_2_Fod_P();
                            this.saveFeedRow_1_Fod_P(0);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_0_Fod_P(0);
                            this.receiveFeedRow_0_Fod_P();
                        }
                    }
                    else if (responseJson.data.length == 2) {
                        this.setState({
                            CB: null,
                            quan_brl: null,
                            checked: false,
                            BarrelsStatus: false,
                            CB1: null,
                            quan_bale: null,
                            checked1: false,
                            BaleStatus: false,
                            CB2: null,
                            quan_pb: null,
                            checked2: false,
                            PolytheneStatus: false

                        });

                        if (responseJson.data[0].packaging == 'BRL') {
                            this.setState({
                                CB: responseJson.data[0].packaging,
                                quan_brl: responseJson.data[0].qty_kg,
                                checked: true,
                                BarrelsStatus: true

                            });
                            this.saveFeedRow_0_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_1_Fod_P(0);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_2_Fod_P(0);
                            this.receiveFeedRow_2_Fod_P();

                            if (responseJson.data[1].packaging == 'BAL') {
                                this.setState({
                                    CB1: responseJson.data[1].packaging,
                                    quan_bale: responseJson.data[1].qty_kg,
                                    checked1: true,
                                    BaleStatus: true
                                });
                                this.saveFeedRow_1_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_1_Fod_P();
                                this.saveFeedRow_2_Fod_P(0);
                                this.receiveFeedRow_2_Fod_P();
                            }
                            else {
                                this.setState({
                                    CB2: responseJson.data[1].packaging,
                                    quan_pb: responseJson.data[1].qty_kg,
                                    checked2: true,
                                    PolytheneStatus: true

                                });
                                this.saveFeedRow_2_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_2_Fod_P();
                                this.saveFeedRow_1_Fod_P(0);
                                this.receiveFeedRow_1_Fod_P();
                            }
                        }

                        else if (responseJson.data[0].packaging == 'BAL') {
                            this.setState({
                                CB1: responseJson.data[0].packaging,
                                quan_bale: responseJson.data[0].qty_kg,
                                checked1: true,
                                BaleStatus: true
                            });
                            this.saveFeedRow_1_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_1_Fod_P();
                            this.saveFeedRow_0_Fod_P(0);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_2_Fod_P(0);
                            this.receiveFeedRow_2_Fod_P();

                            if (responseJson.data[1].packaging == 'PB') {
                                this.setState({
                                    CB2: responseJson.data[1].packaging,
                                    quan_pb: responseJson.data[1].qty_kg,
                                    checked2: true,
                                    PolytheneStatus: true

                                });
                                this.saveFeedRow_2_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_2_Fod_P();
                                this.saveFeedRow_0_Fod_P(0);
                                this.receiveFeedRow_0_Fod_P();
                            }
                            else {
                                this.setState({
                                    CB: responseJson.data[1].packaging,
                                    quan_brl: responseJson.data[1].qty_kg,
                                    checked: true,
                                    BarrelsStatus: true

                                });
                                this.saveFeedRow_0_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_0_Fod_P();
                                this.saveFeedRow_2_Fod_P(0);
                                this.receiveFeedRow_2_Fod_P();
                            }
                        }
                        if (responseJson.data[0].packaging == 'PB') {
                            this.setState({
                                CB2: responseJson.data[0].packaging,
                                quan_pb: responseJson.data[0].qty_kg,
                                checked2: true,
                                PolytheneStatus: true

                            });
                            this.saveFeedRow_2_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_2_Fod_P();
                            this.saveFeedRow_0_Fod_P(0);
                            this.receiveFeedRow_0_Fod_P();
                            this.saveFeedRow_1_Fod_P(0);
                            this.receiveFeedRow_1_Fod_P();

                            if (responseJson.data[1].packaging == 'BAL') {
                                this.setState({
                                    CB1: responseJson.data[1].packaging,
                                    quan_bale: responseJson.data[1].qty_kg,
                                    checked1: true,
                                    BaleStatus: true
                                });
                                this.saveFeedRow_1_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_1_Fod_P();
                                this.saveFeedRow_0_Fod_P(0);
                                this.receiveFeedRow_0_Fod_P();
                            }
                            else {
                                this.setState({
                                    CB: responseJson.data[1].packaging,
                                    quan_brl: responseJson.data[1].qty_kg,
                                    checked: true,
                                    BarrelsStatus: true

                                });
                                this.saveFeedRow_0_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                                this.receiveFeedRow_0_Fod_P();
                                this.saveFeedRow_1_Fod_P(0);
                                this.receiveFeedRow_1_Fod_P();
                            }
                        }


                    }

                    else if (responseJson.data.length == 3) {
                        this.setState({
                            CB: null,
                            quan_brl: null,
                            checked: false,
                            BarrelsStatus: false,
                            CB1: null,
                            quan_bale: null,
                            checked1: false,
                            BaleStatus: false,
                            CB2: null,
                            quan_pb: null,
                            checked2: false,
                            PolytheneStatus: false

                        });

                        if (responseJson.data[0].packaging == 'BRL') {
                            this.setState({
                                CB: responseJson.data[0].packaging,
                                quan_brl: responseJson.data[0].qty_kg,
                                checked: true,
                                BarrelsStatus: true,

                                // edited one 
                                CB1: responseJson.data[1].packaging,
                                quan_bale: responseJson.data[1].qty_kg,
                                checked1: true,
                                BaleStatus: true,
                                CB2: responseJson.data[2].packaging,
                                quan_pb: responseJson.data[2].qty_kg,
                                checked2: true,
                                PolytheneStatus: true

                            });
                            this.saveFeedRow_0_Fod_P(responseJson.data[0].slgpurch_feed_rowno);
                            this.receiveFeedRow_0_Fod_P();
                        }
                        if (responseJson.data[1].packaging == 'BAL') {
                            this.setState({
                                CB1: responseJson.data[1].packaging,
                                quan_bale: responseJson.data[1].qty_kg,
                                checked1: true,
                                BaleStatus: true

                            });
                            this.saveFeedRow_1_Fod_P(responseJson.data[1].slgpurch_feed_rowno);
                            this.receiveFeedRow_1_Fod_P();
                        }
                        if (responseJson.data[2].packaging == 'PB') {
                            this.setState({
                                CB2: responseJson.data[2].packaging,
                                quan_pb: responseJson.data[2].qty_kg,
                                checked2: true,
                                PolytheneStatus: true

                            });
                            this.saveFeedRow_2_Fod_P(responseJson.data[2].slgpurch_feed_rowno);
                            this.receiveFeedRow_2_Fod_P();
                        }

                    }

                    this.saveSeqNoFod_P(responseJson.data[0].seq_no);
                    this.receiveSeqNoFod_P();
                    Keyboard.dismiss();
                }
                else {
                    this.saveSeqNoFod_P(seq_no + 1);
                    this.receiveSeqNoFod_P();
                    this.props.navigation.goBack();
                    this.props.navigation.push("BuyAdFodder");
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionDelete = () => {

        const { row_no } = this.state;
        const { seq_no } = this.state;
        const { Pro_Ser_type } = this.state;

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/delete_feed_purchad", {
            method: "DELETE",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                purch_row_no: row_no,
                seq_no: seq_no,
                prodsvc_id: Pro_Ser_type
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (responseJson.success == true) {
                    this.saveSeqNoFod_P(seq_no);
                    this.receiveSeqNoFod_P();
                    Alert.alert(responseJson.message);
                    this.SubmitFunctionNextForUpdate();
                    Keyboard.dismiss();
                } else {
                    Alert.alert(responseJson.message);
                }
            })
            .catch(error => {
                console.error(error);
            });

    };

    componentDidMount() {

        const { navigation } = this.props;
        this.focusListener = navigation.addListener("didFocus", () => {
            this.setState(({ uniqueValue }) => ({
                uniqueValue: uniqueValue + 1
            }));
            this.setState({
                isLoading: true,
                DayFod_P: "",
                feedType: "",
                Comments: "",
                Ad_Title_P: "",
                CB: null,
                checked: false,
                BarrelsStatus: false,
                CB1: null,
                checked1: false,
                BaleStatus: false,
                CB2: null,
                checked2: false,
                PolytheneStatus: false,
                quan_brl: "",
                quan_bale: "",
                quan_pb: "",
            });
            this.setState({ isLoading: true });
            this.ShowAlertWithDelay();
            this.receiveLang();
            this.receiveToken();
            this.receiveAdid_Fod_P();
            this.receiveDayFod_P();
            this.receiveTitleFod_P();
            this.receiveRowNoFod_P();
            this.receiveSeqNoFod_P();
            this.receiveFeedRow_0_Fod_P();
            this.receiveFeedRow_1_Fod_P();
            this.receiveFeedRow_2_Fod_P();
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
        this.props.navigation.push('MainScreen')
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

    ShowAlertWithDelay = () => {
        setTimeout(() => {
            this.getPickerElement();
            this.setState({ isLoading: false });
        }, 2000);
    };

    toggle() {

        if (this.state.checked == false) {
            this.setState({ CB: 'BRL' });
        }
        else {
            this.setState({ CB: null });
        }
    }

    toggle1() {

        if (this.state.checked1 == false) {
            this.setState({ CB1: 'BAL' });
        }
        else {
            this.setState({ CB1: null });
        }
    }

    toggle2() {

        if (this.state.checked2 == false) {
            this.setState({ CB2: 'PB' });
        }
        else {
            this.setState({ CB2: null });
        }
    }


    render() {
        const keyboardVerticalOffset = Platform.OS === 'ios' ? 90 : 0
        return (
            <SafeAreaView>
                <Loader isLoading={this.state.isLoading} />
                <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : null}
                    keyboardVerticalOffset={keyboardVerticalOffset}>
                    <ScrollView keyboardShouldPersistTaps={'handled'}>
                        <View style={styles.mainScreenBox}>
                            <Text style={styles.title}>{I18n.t("p_fodder")}</Text>

                            {this.state.Adid_Fod_P !== null ? <View>
                                <Text style={styles.textitem}>{I18n.t("title")} : {this.state.Ad_Title_P}</Text>
                                <Text style={styles.textitem}>{I18n.t("day")} : {this.state.DayFod_P} {I18n.t("month")}</Text>
                            </View> : null}

                            {this.state.Adid_Fod_P == null ? <View>
                                <Text style={styles.textitem}>{I18n.t("day")} *</Text>
                                <View style={styles.picker_Style}>
                                    <RNPickerSelect
                                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                        items={this.state.PickerHolder["ad_duration"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                        onValueChange={(value) =>
                                            this.setState({ DayFod_P: value })
                                        }
                                        value={this.state.DayFod_P}
                                        ref={(el) => {
                                            this.durationPicker = el;
                                        }}
                                        InputAccessoryView={this.InputAccessoryView}
                                        useNativeAndroidPickerStyle={true}
                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                        style={{ ...pickerSelectStyles }}
                                    />
                                </View>
                            </View> : null}

                            {this.state.Adid_Fod_P == null ?
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("title")} *</Text>
                                    <TextInput
                                        ref={'title'}
                                        returnKeyType='next'
                                        placeholder={I18n.t("title")}
                                        onChangeText={Ad_Title_P => this.setState({ Ad_Title_P })}
                                        placeholderTextColor="#6F6E6E"
                                        maxLength={100}
                                        style={styles.txtinput}
                                        value={this.state.Ad_Title_P}
                                    ></TextInput>
                                </View> : null}

                            <View>
                                <Text style={styles.textitem}>{I18n.t("fodder_type")} *</Text>
                                <View style={styles.picker_Style}>
                                    <RNPickerSelect
                                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                        items={this.state.PickerHolder["feed"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                        onValueChange={(value) =>
                                            this.setState({ feedType: value })
                                        }
                                        value={this.state.feedType}
                                        ref={(el) => {
                                            this.feedPicker = el;
                                        }}
                                        InputAccessoryView={this.InputAccessoryView}
                                        useNativeAndroidPickerStyle={true}
                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                        style={{ ...pickerSelectStyles }}
                                    />
                                </View>
                            </View>

                            <View style={{ flexDirection: 'row' }}>
                                <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("packaging")} *</Text>
                                <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("qty_kg")} *</Text>
                            </View>

                            <View style={{ alignItems: 'flex-start', justifyContent: 'flex-start', marginLeft: '2%', flexDirection: 'row' }}>
                                <View style={{ width: '43%', flexDirection: 'row', alignItems: 'center' }}>
                                    <CheckBox
                                        tintColors={{ true: COLOR.PRIMARY }}
                                        value={this.state.checked}
                                        style={{ width: 20, height: 20, marginRight: 8 }}
                                        boxType={'square'}
                                        onCheckColor={COLOR.PRIMARY}
                                        onTintColor={COLOR.PRIMARY}
                                        onValueChange={() => {
                                            this.setState(prevstate => (
                                                {
                                                    BarrelsStatus: !prevstate.checked,
                                                    checked: !prevstate.checked
                                                }
                                            ))
                                            this.toggle();
                                        }}
                                    />
                                    <Text style={[styles.textitem]}>{I18n.t("barrels")}</Text>
                                </View>

                                <TextInput
                                    placeholder={I18n.t("qty_kg")}
                                    placeholderTextColor="#6F6E6E"
                                    keyboardType="numeric"
                                    maxLength={7}
                                    onChangeText={quan_brl => this.setState({ quan_brl })}
                                    value={this.state.quan_brl}
                                    style={[styles.textbox1, { width: '50%' }]}
                                    editable={this.state.BarrelsStatus}>
                                </TextInput>
                            </View>
                            <View>

                                <View style={{ alignItems: 'flex-start', justifyContent: 'flex-start', marginLeft: '2%', flexDirection: 'row' }}>
                                    <View style={{ width: '43%', flexDirection: 'row', alignItems: 'center' }}>
                                        <CheckBox
                                            tintColors={{ true: COLOR.PRIMARY }}
                                            value={this.state.checked1}
                                            style={{ width: 20, height: 20, marginRight: 8 }}
                                            boxType={'square'}
                                            onCheckColor={COLOR.PRIMARY}
                                            onTintColor={COLOR.PRIMARY}
                                            onValueChange={() => {
                                                this.setState(prevstate => (
                                                    {
                                                        BaleStatus: !prevstate.checked1,
                                                        checked1: !prevstate.checked1
                                                    }
                                                ))
                                                this.toggle1();
                                            }}
                                        />
                                        <Text style={[styles.textitem]}>{I18n.t("bale")}</Text>
                                    </View>
                                    <TextInput
                                        placeholder={I18n.t("qty_kg")}
                                        placeholderTextColor="#6F6E6E"
                                        keyboardType="numeric"
                                        maxLength={7}
                                        onChangeText={quan_bale => this.setState({ quan_bale })}
                                        value={this.state.quan_bale}
                                        style={[styles.textbox1, { width: '50%' }]}
                                        editable={this.state.BaleStatus}
                                    >
                                    </TextInput>
                                </View>

                                <View style={{ alignItems: 'flex-start', justifyContent: 'flex-start', marginLeft: '2%', flexDirection: 'row' }}>
                                    <View style={{ width: '43%', flexDirection: 'row', alignItems: 'center' }}>
                                        <CheckBox
                                            tintColors={{ true: COLOR.PRIMARY }}
                                            value={this.state.checked2}
                                            style={{ width: 20, height: 20, marginRight: 8 }}
                                            boxType={'square'}
                                            onCheckColor={COLOR.PRIMARY}
                                            onTintColor={COLOR.PRIMARY}
                                            onValueChange={() => {
                                                this.setState(prevstate => (
                                                    {
                                                        PolytheneStatus: !prevstate.checked2,
                                                        checked2: !prevstate.checked2
                                                    }
                                                ))
                                                this.toggle2();
                                            }}
                                        />
                                        <Text style={[styles.textitem]}>{I18n.t("polythene")}</Text>
                                    </View>
                                    <TextInput
                                        placeholder={I18n.t("qty_kg")}
                                        placeholderTextColor="#6F6E6E"
                                        keyboardType="numeric"
                                        maxLength={7}
                                        onChangeText={quan_pb => this.setState({ quan_pb })}
                                        value={this.state.quan_pb}
                                        style={[styles.textbox1, { width: '50%' }]}
                                        editable={this.state.PolytheneStatus}>
                                    </TextInput>
                                </View>

                                <Text style={styles.textitem}>{I18n.t("comments")} </Text>
                                <TextInput
                                    multiline={true}
                                    placeholder={I18n.t("comments")}
                                    placeholderTextColor="#6F6E6E"
                                    onChangeText={Comments => this.setState({ Comments })}
                                    value={this.state.Comments}
                                    style={[styles.txtinput, { height: 100 }]}
                                >
                                </TextInput>
                            </View>

                            <View style={styles.ClickYes}>
                                <Text style={styles.textitem}>{I18n.t("ad_feed_text")} </Text>
                                <TouchableOpacity onPress={this.SubmitFunctionYes}><Text style={[styles.textitem, { marginLeft: -18, color: 'orange' }]} >{I18n.t("yes")}</Text></TouchableOpacity>
                            </View>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', }}>
                                <View style={{ justifyContent: 'flex-start', }}>
                                    {this.state.seq_no !== null ? <TouchableOpacity style={styles.btn_tran} onPress={this.SubmitFunctionPre}><Text style={[styles.textitem, { color: 'orange' }]} >{I18n.t("previous_btn")}</Text></TouchableOpacity> : null}
                                </View>
                                {/* <View style={{ justifyContent: 'flex-start', }}>
                {this.state.seq_no !== null ? <TouchableOpacity style={styles.btn_tran} onPress={this.SubmitFunctionCreateNew}><Text style={[styles.textitem, { color: 'orange' }]} >{I18n.t("new")}</Text></TouchableOpacity> : null}
              </View> */}
                                <View style={{ justifyContent: 'flex-start', }}>
                                    {this.state.seq_no !== null ? <TouchableOpacity style={styles.btn_tran} onPress={this.SubmitFunctionNxt}><Text style={[styles.textitem, { color: 'orange' }]} >{I18n.t("next_btn")}</Text></TouchableOpacity> : null}
                                </View>
                            </View>
                            <TouchableOpacity
                                style={styles.AllBtn}
                                onPress={e => { this.SubmitFunctionNo(e) }}
                            >
                                <Text style={styles.btn_txt}>{I18n.t("submit_btn")}</Text>
                            </TouchableOpacity>
                            {this.state.seq_no !== null ? <TouchableOpacity
                                style={[styles.AllBtn, { marginTop: 5 }]}
                                onPress={this.SubmitFunctionUpdate}
                            >
                                <Text style={styles.btn_txt}>{I18n.t("update")}</Text>
                            </TouchableOpacity> : null}
                            {this.state.seq_no !== null ? <TouchableOpacity
                                style={[styles.AllBtn, { marginTop: 5 }]}
                                onPress={this.SubmitFunctionDelete}
                            >
                                <Text style={styles.btn_txt}>{I18n.t("delete")}</Text>
                            </TouchableOpacity> : null}

                            {/* <Text>{this.state.Ad_type} = Ad_type</Text>
                        <Text>{this.state.Adid_Fod_P} = Adid_Fod_P</Text>
                        <Text>{this.state.DayFod_P} = DayFod_P</Text>
                        <Text>{this.state.row_no} = RowNoFod_P</Text>
                        <Text>{this.state.seq_no} = seq_no</Text>
                        <Text>{this.state.FeedRow_0_Fod_P} = packaging 0</Text>
                        <Text>{this.state.FeedRow_1_Fod_P} = packaging 1</Text>
                        <Text>{this.state.FeedRow_2_Fod_P} = packaging 2</Text> */}
                        </View>

                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        );
    }
}

export default BuyAdFodder;