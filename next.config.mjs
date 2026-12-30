export default {
  async headers(){
    // Only these public runtime assets are readable by the opaque lab frame.
    return [{source:'/:path*',headers:[{key:'X-Content-Type-Options',value:'nosniff'},{key:'X-Frame-Options',value:'DENY'},{key:'Referrer-Policy',value:'no-referrer'},{key:'Content-Security-Policy',value:"object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'"}]},{source:'/runtime/:path*',headers:[
      {key:'Access-Control-Allow-Origin',value:'*'},
      {key:'Cross-Origin-Resource-Policy',value:'cross-origin'}
    ]}]
  }
}

