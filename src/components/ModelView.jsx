import { OrbitControls, PerspectiveCamera, View } from '@react-three/drei'
import { Suspense } from 'react'
import * as THREE from 'three'
import IPhone from './IPhone'
import Lights from './Lights'

const ModelView = ({index,groupRef,gsapType,controlRef,setrotationState,item,size}) => {
  return (
    <View
        index={index}
        id={gsapType}
        className={ `w-full h-full ${index=== 2} ? 'right-[-100%]: ''`}
    >
        {/* {AmbientLight} */}
        <ambientLight intensity={0.3}/>

        <PerspectiveCamera makeDefault position={[0,0,4]}/>

        <Lights/>
        <OrbitControls
          makeDefault
          ref={controlRef}
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.5}
          target = {new THREE.Vector3(0,0,0)}
          onEnd = {()=> setrotationState(controlRef.current.getAzimuthalAngle())}
        />
        <group ref={groupRef} name={`${index ===1} ? 'small' : 'large'`}
        position={[0,0,0]}>
          <Suspense fallback={<div>Loading</div>}>
            <IPhone
              scale={index === 1 ? [15,15,15] : [17,17,17]}
              item={item}
              size={size}
            />
          </Suspense>
        </group>

    </View>
  )
}

export default ModelView