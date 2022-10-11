import React, { Component } from 'react';
import {
  StyleSheet,
  View,
  Modal,
  ActivityIndicator
} from 'react-native';

import COLOR from '../styles/Color';
import styles from '../styles/Styles';

const Loader = props => {
  const {
    isLoading,
    ...attributes
  } = props;

  return (
    <Modal
      transparent={true}
      animationType={'fade'}
      visible={isLoading}
      onRequestClose={() => {console.log('close modal')}}>
      <View style={styles.modalBackground}>
        <View style={styles.activityIndicatorWrapper}>
          <ActivityIndicator
            color='orange'
            size='large'
            animating={isLoading} />
        </View>
      </View>
    </Modal>
  )
}


export default Loader;