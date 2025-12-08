import { View } from '@tarojs/components'
import { useLoad } from '@tarojs/taro'
import './index.scss'
import MultiGallery from '../../components/MultiGallery'
import { MockImageList, MockTabList } from '../../data/mock' 

export default function Index () {
  useLoad(() => {
    console.log('Page loaded.')
  })

  return (
    <View className='index'>
      <MultiGallery imgList={MockImageList} tabList={MockTabList} initialTabIndex={0} />
    </View>
  )
}
