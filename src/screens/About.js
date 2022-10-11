import React, { Component } from 'react';
import { BackHandler, Image, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
//import styles from '../styles/Styles';
import I18n from 'react-native-i18n';
import { localstor } from './LocalStore';



export default class About extends Component {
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


    componentDidMount() {
        this.receiveLang();
    }

    render() {
        return (
            <SafeAreaView>
                <ScrollView keyboardShouldPersistTaps={'handled'}>
                    <View style={styles.container}>
                        <Image style={styles.icon} source={require("../assets/mod_icon.png")} />
                        <Text style={styles.description}>{I18n.t("about_descrption")}</Text>
                        <View>
                            <View style={styles.menuBox}>
                                <Image style={styles.company_icon} source={require("../assets/fundedby_icon.png")} />
                                <Text style={styles.info}>{I18n.t("fundedby")}</Text>
                            </View>
                            <View style={styles.menuBox}>
                                <Image style={styles.company_icon} source={require("../assets/facilitatedby_icon.png")} />
                                <Text style={styles.info}>{I18n.t("facilitatedby")}</Text>
                            </View>
                            <View style={styles.menuBox}>
                                <Image style={styles.company_icon} source={require("../assets/implementedby_icon.png")} />
                                <Text style={styles.info}>{I18n.t("implementedby")}</Text>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </SafeAreaView>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        paddingTop: 50,
    },
    icon: {
        width: 120,
        height: 120,
    },
    description: {
        marginTop: 20,
        textAlign: 'center',
        color: "#696969",
        fontSize: 14,
        margin: 20,
    },
    menuBox: {
        backgroundColor: '#fff',
        width: 240,
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 12,
        marginTop: 10,
    },
    company_icon: {
        width: 100,
        height: 60,
    },
    info: {
        marginTop: 5,
        fontSize: 14,
        color: "#696969",
        fontWeight: 'normal'
    }
});
