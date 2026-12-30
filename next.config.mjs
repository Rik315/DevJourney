export default {
  async headers(){
    // Only these public runtime assets are readable by the opaque lab frame.
    return [{source:'/runtime/:path*',headers:[
      {key:'Access-Control-Allow-Origin',value:'*'},
      {key:'Cross-Origin-Resource-Policy',value:'cross-origin'}
    ]}]
  }
}
