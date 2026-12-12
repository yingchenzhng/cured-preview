import{r as a,u as Te,c as rt,a as ot,b as fe,D as at,V as P,d as he,P as Ne,O as He,v as Ie,I as lt,F as Pe,e as ue,f as q,W as ct,B as pe,S as Fe,g as dt,U as Le,h as Ae,M as Ve,i as Z,L as ft,k as ut,l as mt,C as ht,m as pt,j as h,n as xt,o as vt,p as gt}from"./index-jt5gI4bE.js";import{f as Ue}from"./Scanner-B4wpCf7e.js";const K=new P,xe=new P,yt=new P,je=new he;function bt(i,e,t){const r=K.setFromMatrixPosition(i.matrixWorld);r.project(e);const n=t.width/2,s=t.height/2;return[r.x*n+n,-(r.y*s)+s]}function wt(i,e){const t=K.setFromMatrixPosition(i.matrixWorld),r=xe.setFromMatrixPosition(e.matrixWorld),n=t.sub(r),s=e.getWorldDirection(yt);return n.angleTo(s)>Math.PI/2}function St(i,e,t,r){const n=K.setFromMatrixPosition(i.matrixWorld),s=n.clone();s.project(e),je.set(s.x,s.y),t.setFromCamera(je,e);const d=t.intersectObjects(r,!0);if(d.length){const l=d[0].distance;return n.distanceTo(t.ray.origin)<l}return!0}function Et(i,e){if(e instanceof He)return e.zoom;if(e instanceof Ne){const t=K.setFromMatrixPosition(i.matrixWorld),r=xe.setFromMatrixPosition(e.matrixWorld),n=e.fov*Math.PI/180,s=t.distanceTo(r);return 1/(2*Math.tan(n/2)*s)}else return 1}function Mt(i,e,t){if(e instanceof Ne||e instanceof He){const r=K.setFromMatrixPosition(i.matrixWorld),n=xe.setFromMatrixPosition(e.matrixWorld),s=r.distanceTo(n),d=(t[1]-t[0])/(e.far-e.near),l=t[1]-d*e.far;return Math.round(d*s+l)}}const me=i=>Math.abs(i)<1e-10?0:i;function ke(i,e,t=""){let r="matrix3d(";for(let n=0;n!==16;n++)r+=me(e[n]*i.elements[n])+(n!==15?",":")");return t+r}const _t=(i=>e=>ke(e,i))([1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1]),Pt=(i=>(e,t)=>ke(e,i(t),"translate(-50%,-50%)"))(i=>[1/i,1/i,1/i,1,-1/i,-1/i,-1/i,-1,1/i,1/i,1/i,1,1,1,1,1]);function Lt(i){return i&&typeof i=="object"&&"current"in i}const At=a.forwardRef(({children:i,eps:e=.001,style:t,className:r,prepend:n,center:s,fullscreen:d,portal:l,distanceFactor:c,sprite:v=!1,transform:m=!1,occlude:f,onOcclude:p,castShadow:z,receiveShadow:C,material:w,geometry:S,zIndexRange:E=[16777271,0],calculatePosition:T=bt,as:o="div",wrapperClass:u,pointerEvents:O="auto",...U},H)=>{const{gl:ye,camera:M,scene:be,size:L,raycaster:Ze,events:Xe,viewport:Je}=Te(),[_]=a.useState(()=>document.createElement(o)),re=a.useRef(null),j=a.useRef(null),we=a.useRef(0),Q=a.useRef([0,0]),X=a.useRef(null),oe=a.useRef(null),G=l?.current||Xe.connected||ye.domElement.parentNode,N=a.useRef(null),Y=a.useRef(!1),ee=a.useMemo(()=>f&&f!=="blending"||Array.isArray(f)&&f.length&&Lt(f[0]),[f]);a.useLayoutEffect(()=>{const A=ye.domElement;f&&f==="blending"?(A.style.zIndex=`${Math.floor(E[0]/2)}`,A.style.position="absolute",A.style.pointerEvents="none"):(A.style.zIndex=null,A.style.position=null,A.style.pointerEvents=null)},[f]),a.useLayoutEffect(()=>{if(j.current){const A=re.current=rt.createRoot(_);if(be.updateMatrixWorld(),m)_.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{const x=T(j.current,M,L);_.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${x[0]}px,${x[1]}px,0);transform-origin:0 0;`}return G&&(n?G.prepend(_):G.appendChild(_)),()=>{G&&G.removeChild(_),A.unmount()}}},[G,m]),a.useLayoutEffect(()=>{u&&(_.className=u)},[u]);const Se=a.useMemo(()=>m?{position:"absolute",top:0,left:0,width:L.width,height:L.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:s?"translate3d(-50%,-50%,0)":"none",...d&&{top:-L.height/2,left:-L.width/2,width:L.width,height:L.height},...t},[t,s,d,L,m]),Ke=a.useMemo(()=>({position:"absolute",pointerEvents:O}),[O]);a.useLayoutEffect(()=>{if(Y.current=!1,m){var A;(A=re.current)==null||A.render(a.createElement("div",{ref:X,style:Se},a.createElement("div",{ref:oe,style:Ke},a.createElement("div",{ref:H,className:r,style:t,children:i}))))}else{var x;(x=re.current)==null||x.render(a.createElement("div",{ref:H,style:Se,className:r,children:i}))}});const $=a.useRef(!0);ot(A=>{if(j.current){M.updateMatrixWorld(),j.current.updateWorldMatrix(!0,!1);const x=m?Q.current:T(j.current,M,L);if(m||Math.abs(we.current-M.zoom)>e||Math.abs(Q.current[0]-x[0])>e||Math.abs(Q.current[1]-x[1])>e){const I=wt(j.current,M);let R=!1;ee&&(Array.isArray(f)?R=f.map(F=>F.current):f!=="blending"&&(R=[be]));const J=$.current;if(R){const F=St(j.current,M,Ze,R);$.current=F&&!I}else $.current=!I;J!==$.current&&(p?p(!$.current):_.style.display=$.current?"block":"none");const te=Math.floor(E[0]/2),Qe=f?ee?[E[0],te]:[te-1,0]:E;if(_.style.zIndex=`${Mt(j.current,M,Qe)}`,m){const[F,Me]=[L.width/2,L.height/2],ae=M.projectionMatrix.elements[5]*Me,{isOrthographicCamera:_e,top:Ye,left:et,bottom:tt,right:nt}=M,it=_t(M.matrixWorldInverse),st=_e?`scale(${ae})translate(${me(-(nt+et)/2)}px,${me((Ye+tt)/2)}px)`:`translateZ(${ae}px)`;let V=j.current.matrixWorld;v&&(V=M.matrixWorldInverse.clone().transpose().copyPosition(V).scale(j.current.scale),V.elements[3]=V.elements[7]=V.elements[11]=0,V.elements[15]=1),_.style.width=L.width+"px",_.style.height=L.height+"px",_.style.perspective=_e?"":`${ae}px`,X.current&&oe.current&&(X.current.style.transform=`${st}${it}translate(${F}px,${Me}px)`,oe.current.style.transform=Pt(V,1/((c||10)/400)))}else{const F=c===void 0?1:Et(j.current,M)*c;_.style.transform=`translate3d(${x[0]}px,${x[1]}px,0) scale(${F})`}Q.current=x,we.current=M.zoom}}if(!ee&&N.current&&!Y.current)if(m){if(X.current){const x=X.current.children[0];if(x!=null&&x.clientWidth&&x!=null&&x.clientHeight){const{isOrthographicCamera:I}=M;if(I||S)U.scale&&(Array.isArray(U.scale)?U.scale instanceof P?N.current.scale.copy(U.scale.clone().divideScalar(1)):N.current.scale.set(1/U.scale[0],1/U.scale[1],1/U.scale[2]):N.current.scale.setScalar(1/U.scale));else{const R=(c||10)/400,J=x.clientWidth*R,te=x.clientHeight*R;N.current.scale.set(J,te,1)}Y.current=!0}}}else{const x=_.children[0];if(x!=null&&x.clientWidth&&x!=null&&x.clientHeight){const I=1/Je.factor,R=x.clientWidth*I,J=x.clientHeight*I;N.current.scale.set(R,J,1),Y.current=!0}N.current.lookAt(A.camera.position)}});const Ee=a.useMemo(()=>({vertexShader:m?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[m]);return a.createElement("group",fe({},U,{ref:j}),f&&!ee&&a.createElement("mesh",{castShadow:z,receiveShadow:C,ref:N},S||a.createElement("planeGeometry",null),w||a.createElement("shaderMaterial",{side:at,vertexShader:Ee.vertexShader,fragmentShader:Ee.fragmentShader})))}),Ge=Ie>=125?"uv1":"uv2",ze=new pe,ne=new P;class ve extends lt{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],r=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(r),this.setAttribute("position",new Pe(e,3)),this.setAttribute("uv",new Pe(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,r=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),r.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const r=new ue(t,6,1);return this.setAttribute("instanceStart",new q(r,3,0)),this.setAttribute("instanceEnd",new q(r,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let r;e instanceof Float32Array?r=e:Array.isArray(e)&&(r=new Float32Array(e));const n=new ue(r,t*2,1);return this.setAttribute("instanceColorStart",new q(n,t,0)),this.setAttribute("instanceColorEnd",new q(n,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ct(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pe);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ze.setFromBufferAttribute(t),this.boundingBox.union(ze))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fe),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const r=this.boundingSphere.center;this.boundingBox.getCenter(r);let n=0;for(let s=0,d=e.count;s<d;s++)ne.fromBufferAttribute(e,s),n=Math.max(n,r.distanceToSquared(ne)),ne.fromBufferAttribute(t,s),n=Math.max(n,r.distanceToSquared(ne));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}class $e extends ve{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const t=e.length-3,r=new Float32Array(2*t);for(let n=0;n<t;n+=3)r[2*n]=e[n],r[2*n+1]=e[n+1],r[2*n+2]=e[n+2],r[2*n+3]=e[n+3],r[2*n+4]=e[n+4],r[2*n+5]=e[n+5];return super.setPositions(r),this}setColors(e,t=3){const r=e.length-t,n=new Float32Array(2*r);if(t===3)for(let s=0;s<r;s+=t)n[2*s]=e[s],n[2*s+1]=e[s+1],n[2*s+2]=e[s+2],n[2*s+3]=e[s+3],n[2*s+4]=e[s+4],n[2*s+5]=e[s+5];else for(let s=0;s<r;s+=t)n[2*s]=e[s],n[2*s+1]=e[s+1],n[2*s+2]=e[s+2],n[2*s+3]=e[s+3],n[2*s+4]=e[s+4],n[2*s+5]=e[s+5],n[2*s+6]=e[s+6],n[2*s+7]=e[s+7];return super.setColors(n,t),this}fromLine(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class ge extends dt{constructor(e){super({type:"LineMaterial",uniforms:Le.clone(Le.merge([Ae.common,Ae.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new he(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${Ie>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(t){this.uniforms.diffuse.value=t}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(t){this.uniforms.linewidth.value=t}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(t){!!t!="USE_DASH"in this.defines&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(t){this.uniforms.dashScale.value=t}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(t){this.uniforms.dashSize.value=t}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(t){this.uniforms.dashOffset.value=t}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(t){this.uniforms.gapSize.value=t}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(t){this.uniforms.opacity.value=t}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(t){this.uniforms.resolution.value.copy(t)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(t){!!t!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}const le=new Z,Ce=new P,Oe=new P,g=new Z,y=new Z,B=new Z,ce=new P,de=new ut,b=new ft,Be=new P,ie=new pe,se=new Fe,D=new Z;let W,k;function De(i,e,t){return D.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),D.multiplyScalar(1/D.w),D.x=k/t.width,D.y=k/t.height,D.applyMatrix4(i.projectionMatrixInverse),D.multiplyScalar(1/D.w),Math.abs(Math.max(D.x,D.y))}function Ut(i,e){const t=i.matrixWorld,r=i.geometry,n=r.attributes.instanceStart,s=r.attributes.instanceEnd,d=Math.min(r.instanceCount,n.count);for(let l=0,c=d;l<c;l++){b.start.fromBufferAttribute(n,l),b.end.fromBufferAttribute(s,l),b.applyMatrix4(t);const v=new P,m=new P;W.distanceSqToSegment(b.start,b.end,m,v),m.distanceTo(v)<k*.5&&e.push({point:m,pointOnLine:v,distance:W.origin.distanceTo(m),object:i,face:null,faceIndex:l,uv:null,[Ge]:null})}}function jt(i,e,t){const r=e.projectionMatrix,s=i.material.resolution,d=i.matrixWorld,l=i.geometry,c=l.attributes.instanceStart,v=l.attributes.instanceEnd,m=Math.min(l.instanceCount,c.count),f=-e.near;W.at(1,B),B.w=1,B.applyMatrix4(e.matrixWorldInverse),B.applyMatrix4(r),B.multiplyScalar(1/B.w),B.x*=s.x/2,B.y*=s.y/2,B.z=0,ce.copy(B),de.multiplyMatrices(e.matrixWorldInverse,d);for(let p=0,z=m;p<z;p++){if(g.fromBufferAttribute(c,p),y.fromBufferAttribute(v,p),g.w=1,y.w=1,g.applyMatrix4(de),y.applyMatrix4(de),g.z>f&&y.z>f)continue;if(g.z>f){const o=g.z-y.z,u=(g.z-f)/o;g.lerp(y,u)}else if(y.z>f){const o=y.z-g.z,u=(y.z-f)/o;y.lerp(g,u)}g.applyMatrix4(r),y.applyMatrix4(r),g.multiplyScalar(1/g.w),y.multiplyScalar(1/y.w),g.x*=s.x/2,g.y*=s.y/2,y.x*=s.x/2,y.y*=s.y/2,b.start.copy(g),b.start.z=0,b.end.copy(y),b.end.z=0;const w=b.closestPointToPointParameter(ce,!0);b.at(w,Be);const S=mt.lerp(g.z,y.z,w),E=S>=-1&&S<=1,T=ce.distanceTo(Be)<k*.5;if(E&&T){b.start.fromBufferAttribute(c,p),b.end.fromBufferAttribute(v,p),b.start.applyMatrix4(d),b.end.applyMatrix4(d);const o=new P,u=new P;W.distanceSqToSegment(b.start,b.end,u,o),t.push({point:u,pointOnLine:o,distance:W.origin.distanceTo(u),object:i,face:null,faceIndex:p,uv:null,[Ge]:null})}}}class qe extends Ve{constructor(e=new ve,t=new ge({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,r=e.attributes.instanceEnd,n=new Float32Array(2*t.count);for(let d=0,l=0,c=t.count;d<c;d++,l+=2)Ce.fromBufferAttribute(t,d),Oe.fromBufferAttribute(r,d),n[l]=l===0?0:n[l-1],n[l+1]=n[l]+Ce.distanceTo(Oe);const s=new ue(n,2,1);return e.setAttribute("instanceDistanceStart",new q(s,1,0)),e.setAttribute("instanceDistanceEnd",new q(s,1,1)),this}raycast(e,t){const r=this.material.worldUnits,n=e.camera;n===null&&!r&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;W=e.ray;const d=this.matrixWorld,l=this.geometry,c=this.material;k=c.linewidth+s,l.boundingSphere===null&&l.computeBoundingSphere(),se.copy(l.boundingSphere).applyMatrix4(d);let v;if(r)v=k*.5;else{const f=Math.max(n.near,se.distanceToPoint(W.origin));v=De(n,f,c.resolution)}if(se.radius+=v,W.intersectsSphere(se)===!1)return;l.boundingBox===null&&l.computeBoundingBox(),ie.copy(l.boundingBox).applyMatrix4(d);let m;if(r)m=k*.5;else{const f=Math.max(n.near,ie.distanceToPoint(W.origin));m=De(n,f,c.resolution)}ie.expandByScalar(m),W.intersectsBox(ie)!==!1&&(r?Ut(this,t):jt(this,n,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(le),this.material.uniforms.resolution.value.set(le.z,le.w))}}class zt extends qe{constructor(e=new $e,t=new ge({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}}const We=a.forwardRef(function({points:e,color:t=16777215,vertexColors:r,linewidth:n,lineWidth:s,segments:d,dashed:l,...c},v){var m,f;const p=Te(E=>E.size),z=a.useMemo(()=>d?new qe:new zt,[d]),[C]=a.useState(()=>new ge),w=(r==null||(m=r[0])==null?void 0:m.length)===4?4:3,S=a.useMemo(()=>{const E=d?new ve:new $e,T=e.map(o=>{const u=Array.isArray(o);return o instanceof P||o instanceof Z?[o.x,o.y,o.z]:o instanceof he?[o.x,o.y,0]:u&&o.length===3?[o[0],o[1],o[2]]:u&&o.length===2?[o[0],o[1],0]:o});if(E.setPositions(T.flat()),r){t=16777215;const o=r.map(u=>u instanceof ht?u.toArray():u);E.setColors(o.flat(),w)}return E},[e,d,r,w]);return a.useLayoutEffect(()=>{z.computeLineDistances()},[e,z]),a.useLayoutEffect(()=>{l?C.defines.USE_DASH="":delete C.defines.USE_DASH,C.needsUpdate=!0},[l,C]),a.useEffect(()=>()=>{S.dispose(),C.dispose()},[S]),a.createElement("primitive",fe({object:z,ref:v},c),a.createElement("primitive",{object:S,attach:"geometry"}),a.createElement("primitive",fe({object:C,attach:"material",color:t,vertexColors:!!r,resolution:[p.width,p.height],linewidth:(f=n??s)!==null&&f!==void 0?f:1,dashed:l,transparent:w===4},c)))});function Bt({outline:i,front:e,side:t,estimatedProfile:r,unit:n,onUseScan:s}){const d=a.useRef(null),l=a.useMemo(()=>{if(!i||!e&&!t)return null;const o=u=>({chordMM:u,riseMM:0,samplesMM:[0,0]});try{return{mesh:pt(i,e??o(i.measurement.maxWidthPixels*i.mmPerPixel),t??o(i.measurement.lengthPixels*i.mmPerPixel))}}catch(u){return{error:u instanceof Error?u.message:String(u)}}},[i,e,t]),c=l?.mesh;a.useEffect(()=>()=>c?.dispose(),[c]);function v(){if(!c)return;const o=new gt().parse(new Ve(c),{binary:!0});return new Uint8Array(o.buffer,o.byteOffset,o.byteLength).slice().buffer}function m(){const o=v();if(!o)return;const u=URL.createObjectURL(new Blob([o],{type:"model/stl"})),O=document.createElement("a");O.href=u,O.download="cured-personalized-nail-mm.stl",O.click(),setTimeout(()=>URL.revokeObjectURL(u),1e3)}function f(){if(!c||!i)return;const o=i.measurement.lengthPixels*i.mmPerPixel,u=i.measurement.maxWidthPixels*i.mmPerPixel;s({length:o,width:u,frontRise:e?e.riseMM*u/e.chordMM:0,sideRise:t?.riseMM??0})}const p=a.useMemo(()=>{if(!c||!i||!c.boundingBox)return null;const{min:o,max:u}=c.boundingBox,O=c.getAttribute("position");let U=0;for(let H=0;H<O.count;H++)if(O.getX(H)===u.x){U=O.getZ(H);break}return{min:o,max:u,widestZ:U}},[c,i]),z=i?i.measurement.lengthPixels*i.mmPerPixel:0,C=i?i.measurement.maxWidthPixels*i.mmPerPixel:0,w=Math.max(z,C),S=n==="px"?"mm":n,E=i&&Ue(i.measurement.lengthPixels,S,i.mmPerPixel),T=i&&Ue(i.measurement.maxWidthPixels,S,i.mmPerPixel);return h.jsxs("section",{className:"mt-4 rounded-3xl border border-chrome bg-white/70 p-4",children:[h.jsx("h3",{className:"font-display text-xl font-bold",children:"Personalized nail"}),c?h.jsxs(h.Fragment,{children:[h.jsx("p",{className:"my-2 text-sm",children:"Rounded-tip shell · 0.8 mm thickness along the height axis"}),(i?.method==="ai"||r)&&h.jsx("p",{className:"mb-2 text-xs",children:"Uses estimated dimensions. Check fit before printing."}),!e&&h.jsx("p",{className:"mb-2 text-xs",children:"Across-nail curvature is flat until you add a front profile."}),!t&&h.jsx("p",{className:"mb-2 text-xs",children:"Along-nail curvature is flat until you add a side profile."}),h.jsxs("div",{className:"relative h-64 rounded-2xl bg-baby-50",children:[h.jsx("div",{ref:d,className:"pointer-events-none absolute inset-0 z-10"}),h.jsxs(xt,{camera:{position:[w*.67,w*1.55,w*.52],far:Math.max(100,z*20)},fallback:h.jsx("p",{children:"3D preview requires WebGL. STL download is available below."}),children:[h.jsx("ambientLight",{intensity:1.8}),h.jsx("directionalLight",{position:[3,8,4],intensity:2}),h.jsx("mesh",{geometry:c,children:h.jsx("meshStandardMaterial",{color:"#fbe1da",roughness:.45})}),p&&h.jsxs(h.Fragment,{children:[h.jsx(Re,{portal:d,start:[p.min.x-w*.12,p.max.y+.2,p.min.z],end:[p.min.x-w*.12,p.max.y+.2,p.max.z],tick:[w*.025,0,0],label:`Length ${E} ${S}`,labelInset:!0,color:"#942a52"}),h.jsx(Re,{portal:d,start:[p.min.x,p.max.y+.2,p.widestZ],end:[p.max.x,p.max.y+.2,p.widestZ],tick:[0,0,w*.025],label:`Width ${T} ${S}`,color:"#0b5974"})]}),h.jsx(vt,{target:[0,0,-z/2]})]})]}),h.jsxs("div",{className:"mt-3 flex flex-wrap justify-center gap-2",children:[h.jsx("button",{className:"y2k-gloss rounded-full border border-chrome px-4 py-2 text-sm",onClick:m,children:"Download STL (mm)"}),h.jsx("button",{className:"y2k-gloss rounded-full border border-chrome px-4 py-2 text-sm",onClick:f,children:"Choose finger"})]})]}):h.jsx("p",{className:"mt-2 text-sm",children:l?.error??"Get a top-view scale and mark at least one profile curve to preview."})]})}function Re({start:i,end:e,tick:t,label:r,color:n,portal:s,labelInset:d=!1}){const l=i.map((c,v)=>(c+e[v])/2);return h.jsxs("group",{children:[h.jsx(We,{points:[i,e],color:n,lineWidth:2}),[i,e].map((c,v)=>h.jsx(We,{color:n,lineWidth:2,points:[c.map((m,f)=>m-t[f]),c.map((m,f)=>m+t[f])]},v)),h.jsx(At,{portal:s.current?{current:s.current}:void 0,position:l,center:!0,style:{pointerEvents:"none"},children:h.jsx("span",{className:"block -translate-y-4 whitespace-nowrap rounded-full bg-white/90 px-2 py-0.5 text-xs font-semibold shadow-sm",style:{color:n,marginLeft:d?44:void 0},children:r})})]})}export{Bt as default};
