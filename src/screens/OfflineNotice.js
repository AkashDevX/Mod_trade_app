import React, { PureComponent } from 'react';
import { View, Text, Dimensions, StyleSheet } from 'react-native';

import NetInfo from "@react-native-community/netinfo";

import { NavigationEvents } from 'react-navigation';
import I18n, { getLanguages } from 'react-native-i18n';
import Translation from '../screens/Translation';

import COLOR from '../styles/Color';
import styles from '../styles/Styles';

function MiniOfflineSign() {
  return (
    <View style={styles.offlineContainer}>
      <Text style={styles.offlineText}>{I18n.t("no_net")}</Text>
    </View>
  );
}

class OfflineNotice extends PureComponent {
 
  constructor(props) {
    super(props);
    this.state = { isConnectedNow: null };
  }

  // componentDidMount() {
  //   this.subscription()
  //   this.isConnectedFetchInterval()
  // }

  // componentWillUnmount() {
  //   if (this.subscription && typeof this.subscription.remove === 'function') {
  //     this.subscription.remove()
  //     clearInterval(this.isConnectedFetchInterval)
  //   }
  // }

  // isConnectedFetchInterval = () =>
  //   setInterval(async () => {
  //     await NetInfo.isConnected.fetch()
  //   }, 1000)

  // subscription = () =>
  //   NetInfo.isConnected.addEventListener(
  //     'connectionChange',
  //     this.handleConnectionChange
  //   )

  // handleConnectionChange = isConnected => {
  //   this.setState({ isConnected })
  // }


    // componentDidMount() {
  //   this.subscription()
  //   this.isConnectedFetchInterval()
  // }

  // componentWillUnmount() {
  //   if (this.subscription && typeof this.subscription.remove === 'function') {
  //     this.subscription.remove()
  //     clearInterval(this.isConnectedFetchInterval)
  //   }
  // }

  // isConnectedFetchInterval = () =>
  //   setInterval(async () => {
  //     await NetInfo.isConnected.fetch()
  //   }, 1000)

  // subscription = () =>
  //   NetInfo.isConnected.addEventListener(
  //     'connectionChange',
  //     this.handleConnectionChange
  //   )

  // handleConnectionChange = isConnected => {
  //   this.setState({ isConnected })
  // }

   subscription = () =>
     NetInfo.fetch().then(state => {
       console.log("Connection type", state.type);
       console.log("Is connected?", state.isConnected);
       this.setState({ isConnectedNow: state.isConnected })
     });

  isConnectedFetchInterval = () =>
    setInterval(async () => {
      await NetInfo.fetch().then(state => {
        this.setState({ isConnectedNow: state.isConnected })
      });
    }, 1000)


  componentDidMount() {
    this.subscription();
    this.isConnectedFetchInterval();
  }

  componentWillUnmount() {
    if (this.subscription && typeof this.subscription.remove === 'function') {
      this.subscription.remove()
      clearInterval(this.isConnectedFetchInterval)
    }
  }

  render() {
    if (!this.state.isConnectedNow) {
      return <MiniOfflineSign />;
    }
    return null;
  }
}
export default OfflineNotice;