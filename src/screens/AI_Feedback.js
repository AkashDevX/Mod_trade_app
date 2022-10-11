import { default as Moment } from 'moment';
import React, { Component } from "react";
import { Alert, BackHandler, Keyboard, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import DatePicker from "react-native-datepicker";
// import all basic components
import I18n from "react-native-i18n";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import RNPickerSelect from 'react-native-picker-select';
import { Rating } from "react-native-ratings";
import Icon from 'react-native-vector-icons/Ionicons';
import { APIUrl } from '../api/APIUrl';
import COLOR from "../styles/Color";
import { pickerSelectStyles } from '../styles/SharedStyles';
import styles from "../styles/Styles";
import Loader from './Loader';
import { localstor } from './LocalStore';
const pickerTimeFormat = "YYYY-MM-DD HH:mm";
const TIME_PICKER = { timeAi: 1 };

class AI_Feedback extends Component {
    constructor(props) {
        super(props);
        this.state = {

            PickerHolder: {},
            PickerHolder_rate: {
                'semen_type': [
                    {
                        record_id: '',
                        sementype_code: '',
                        sementype_des_en: 'Select'
                    }]
            },
            Token: null,
            isLogin: false,
            isLoading: true,
            CowName: null,
            uniqueValue: 0,
            Lang: null,
            Comments: '',
            rat: 0,
            BookID: '',
            refreshing: false,
            time_ai: '',
            Ser: '',
            isTimeAiDatePickerVisible: false,
        };
    }

    ratingCompleted = (rating) => {
        this.setState({ rat: rating });
        console.log("Rating is: " + rating);
    }

    _onRefresh = () => {
        this.setState({ refreshing: true, isLoading: true });
        // fetchData().then(() => {

        //     this.setState({ refreshing: false });
        // });
        this.getPickerElement();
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

    getPickerElement = () => {

        let myApiUrl = APIUrl.webserviceUrl + "/" + this.state.Lang + "/ai_feedback_dropdown/";

        if (this.state.Token !== null) {

            fetch(myApiUrl + this.state.BookID, {
                headers: {
                    Authorization: "Bearer" + " " + this.state.Token,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            }).then((response) => response.json())
                .then((responseJson) => {
                    this.setState({ isLoading: false, PickerHolder: responseJson.data[0], PickerHolder_rate: responseJson.data[0], Ser: responseJson.data[0].role, refreshing: false });
                console.log(responseJson.data);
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
            } else {
                this.setState({ Lang: 'en' });
            }
        });
    }

    saveLang(Sellang) {
        localstor.saveItem('SelLang', Sellang);
    }

    componentDidMount() {

        const { navigation } = this.props;
        this.focusListener = navigation.addListener("didFocus", () => {
            this.setState(({ uniqueValue }) => ({
                uniqueValue: uniqueValue + 1
            }));
            this.setState({ isLoading: true });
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

    SubmitFunction = () => {

        this.setState({ isLoading: true });

        const { Comments } = this.state;
        const { time_ai } = this.state;
        const { use_semen } = this.state;
        const { Ser } = this.state;
        const { rat } = this.state;

        let myApiUrl_1 = APIUrl.webserviceUrl + "/" + this.state.Lang + "/save_feedback/";

        fetch(myApiUrl_1 + this.state.BookID, {
            method: "PUT",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                time_of_ai: time_ai,
                semen_used: use_semen,
                comment: Comments,
                rating: rat,
                role: Ser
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

                    if (responseJson.errors.rating) {
                        Alert.alert(
                            responseJson.errors.rating.toString()
                        );
                    } else if (responseJson.errors.time_of_ai) {
                        Alert.alert(
                            responseJson.errors.time_of_ai.toString()
                        );
                    }
                    // else if (responseJson.errors.semen_used) {
                    //     Alert.alert(
                    //         responseJson.errors.semen_used.toString()
                    //     );
                    // }
                    else if (responseJson.errors.comment) {
                        Alert.alert(
                            responseJson.errors.comment.toString()
                        );
                    }

                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    showDatePicker = (type) => {
        this.setState({ isTimeAiDatePickerVisible: true });
    };

    hideDatePicker = () => {
        this.setState({ isTimeAiDatePickerVisible: false });
    };

    handleAiTimeConfirm = (date) => {
        this.hideDatePicker();
        const formattedDate = this.formatedDate(date);
        this.setState({ time_ai: formattedDate, search: false });
    };

    formatedDate = (date) => {
        const localDate = Moment(date);
        const formattedDate = localDate.format(pickerTimeFormat);
        return formattedDate;
    }

    render() {
        const keyboardVerticalOffset = Platform.OS === 'ios' ? 90 : 0
        const { isTimeAiDatePickerVisible, time_ai } = this.state;
        const dayAI = time_ai === '' ? new Date() : Moment(time_ai).toDate();
        return (
            <SafeAreaView>
                <Loader isLoading={this.state.isLoading} />
                <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : null}
                    keyboardVerticalOffset={keyboardVerticalOffset}>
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
                            <Text style={styles.title}>{I18n.t("ai_f_back")}</Text>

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
                                            {I18n.t("name_cow")}
                                        </Text>
                                        <Text style={styles.description}>
                                            {I18n.t("tag_id")}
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
                                            {I18n.t("age_year")}
                                        </Text>
                                        <Text style={styles.description}>
                                            {I18n.t("req_time")}
                                        </Text>
                                        <Text style={styles.description}>
                                            {I18n.t("book_time")}
                                        </Text>
                                        <Text style={styles.description}>
                                            {I18n.t("res_time")}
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
                                            value={this.state.PickerHolder.cattle_id}
                                        >
                                            {": "} {this.state.PickerHolder.cattle_name}
                                        </Text>
                                        <Text
                                            style={styles.description}
                                            value={this.state.PickerHolder.tag_id}
                                        >
                                            {": "} {this.state.PickerHolder.tag_id}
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
                                        <Text
                                            style={styles.description}
                                            value={this.state.PickerHolder.date_created}
                                        >
                                            {": "} {this.state.PickerHolder.date_created}
                                        </Text>
                                        <Text
                                            style={styles.description}
                                            value={this.state.PickerHolder.time_acknowledged}
                                        >
                                            {": "} {this.state.PickerHolder.time_acknowledged}
                                        </Text>
                                    </View>
                                </View>
                            </View>

                            {this.state.Ser == "AI" ? (<View>
                                <View style={{ flexDirection: 'row' }}>
                                    <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("use_semen")} *</Text>
                                    <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("ai_time")} *</Text>
                                </View>
                                <View style={{ flexDirection: 'row' }}>
                                    <View style={[styles.picker_Style, { width: '50%', marginRight: 5 }]}>
                                        <RNPickerSelect
                                            disabled={this.state.edit_other}
                                            placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                            items={this.state.PickerHolder_rate["semen_type"].map((item, key) => ({ label: item.sementype_des_en, value: item.record_id, key: key }))}
                                            onValueChange={(value) =>
                                                this.setState({ use_semen: value })
                                            }
                                            value={this.state.use_semen}
                                            ref={(el) => {
                                                this.semenTypePicker = el;
                                            }}
                                            InputAccessoryView={this.InputAccessoryView}
                                            useNativeAndroidPickerStyle={true}
                                            Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                            style={{ ...pickerSelectStyles }}
                                        />
                                    </View>
                                    <TouchableOpacity onPress={() => this.showDatePicker(TIME_PICKER.timeAi)} style={{ width: '50%' }}>
                                        <View pointerEvents="none">
                                            <DatePicker
                                                style={[styles.txtinput_date, { width: '100%', marginLeft: 5 }]}
                                                date={this.state.time_ai} //initial date from state
                                                mode="date" //The enum of date, datetime and time
                                                placeholder={I18n.t("sel_time")}
                                                format={'YYYY-MM-DD HH:mm'}
                                                // format={'HH:mm'}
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
                                                onDateChange={(req_time) => {
                                                    this.setState({ time_ai: time_ai, search: false });
                                                }}
                                            />
                                        </View>
                                    </TouchableOpacity>
                                </View>
                            </View>) : <View style={{ flexDirection: "row", paddingTop: "2%" }}>

                                    <Text style={[styles.textitem, { marginTop: '5%' }]}>
                                        {I18n.t("rat")} *
                    </Text>

                                    <Rating
                                        type="custom"
                                        showRating
                                        startingValue={0}
                                        imageSize={40}
                                        onFinishRating={this.ratingCompleted}
                                        style={{ paddingVertical: "2%", marginLeft: '5%' }}
                                        ratingColor="#f1a100"
                                        ratingBackgroundColor="#c8c7c8"
                                    />

                                </View>}

                            <View>
                                <Text style={styles.textitem}>{I18n.t("comments")} *</Text>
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

                            <View>
                                <TouchableOpacity
                                    style={styles.AllBtn}
                                    onPress={this.SubmitFunction}
                                >
                                    <Text style={styles.btn_txt}>{I18n.t("submit_btn")}</Text>
                                </TouchableOpacity>
                            </View>

                        </View>

                    </ScrollView>
                </KeyboardAvoidingView>
                <DateTimePickerModal
                    isVisible={isTimeAiDatePickerVisible}
                    mode="datetime"
                    locale="en_GB"
                    is24Hour={true}
                    date={dayAI}
                    onConfirm={this.handleAiTimeConfirm}
                    onCancel={this.hideDatePicker}
                />
            </SafeAreaView>
        );
    }
}

export default AI_Feedback;