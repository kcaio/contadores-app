// Compiled by ClojureScript 1.11.132 {:optimizations :none}
goog.provide('cljs_http.core');
goog.require('cljs.core');
goog.require('goog.net.EventType');
goog.require('goog.net.XhrIo');
goog.require('goog.net.Jsonp');
goog.require('cljs_http.util');
goog.require('cljs.core.async');
cljs_http.core.pending_requests = cljs.core.atom.call(null,cljs.core.PersistentArrayMap.EMPTY);
/**
 * Attempt to close the given channel and abort the pending HTTP request
 *   with which it is associated.
 */
cljs_http.core.abort_BANG_ = (function cljs_http$core$abort_BANG_(channel){
var temp__5823__auto__ = cljs.core.deref.call(null,cljs_http.core.pending_requests).call(null,channel);
if(cljs.core.truth_(temp__5823__auto__)){
var req = temp__5823__auto__;
cljs.core.swap_BANG_.call(null,cljs_http.core.pending_requests,cljs.core.dissoc,channel);

cljs.core.async.close_BANG_.call(null,channel);

if(cljs.core.truth_(req.hasOwnProperty("abort"))){
return req.abort();
} else {
return new cljs.core.Keyword(null,"jsonp","jsonp",226119588).cljs$core$IFn$_invoke$arity$1(req).cancel(new cljs.core.Keyword(null,"request","request",1772954723).cljs$core$IFn$_invoke$arity$1(req));
}
} else {
return null;
}
});
cljs_http.core.aborted_QMARK_ = (function cljs_http$core$aborted_QMARK_(xhr){
return cljs.core._EQ_.call(null,xhr.getLastErrorCode(),goog.net.ErrorCode.ABORT);
});
/**
 * Takes an XhrIo object and applies the default-headers to it.
 */
cljs_http.core.apply_default_headers_BANG_ = (function cljs_http$core$apply_default_headers_BANG_(xhr,headers){
var formatted_h = cljs.core.zipmap.call(null,cljs.core.map.call(null,cljs_http.util.camelize,cljs.core.keys.call(null,headers)),cljs.core.vals.call(null,headers));
return cljs.core.dorun.call(null,cljs.core.map.call(null,(function (p__14225){
var vec__14226 = p__14225;
var k = cljs.core.nth.call(null,vec__14226,(0),null);
var v = cljs.core.nth.call(null,vec__14226,(1),null);
return xhr.headers.set(k,v);
}),formatted_h));
});
/**
 * Takes an XhrIo object and sets response-type if not nil.
 */
cljs_http.core.apply_response_type_BANG_ = (function cljs_http$core$apply_response_type_BANG_(xhr,response_type){
return xhr.setResponseType((function (){var G__14229 = response_type;
if(cljs.core._EQ_.call(null,new cljs.core.Keyword(null,"array-buffer","array-buffer",519008380),G__14229)){
return goog.net.XhrIo.ResponseType.ARRAY_BUFFER;
} else {
if(cljs.core._EQ_.call(null,new cljs.core.Keyword(null,"blob","blob",1636965233),G__14229)){
return goog.net.XhrIo.ResponseType.BLOB;
} else {
if(cljs.core._EQ_.call(null,new cljs.core.Keyword(null,"document","document",-1329188687),G__14229)){
return goog.net.XhrIo.ResponseType.DOCUMENT;
} else {
if(cljs.core._EQ_.call(null,new cljs.core.Keyword(null,"text","text",-1790561697),G__14229)){
return goog.net.XhrIo.ResponseType.TEXT;
} else {
if(cljs.core._EQ_.call(null,new cljs.core.Keyword(null,"default","default",-1987822328),G__14229)){
return goog.net.XhrIo.ResponseType.DEFAULT;
} else {
if(cljs.core._EQ_.call(null,null,G__14229)){
return goog.net.XhrIo.ResponseType.DEFAULT;
} else {
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__14229)].join('')));

}
}
}
}
}
}
})());
});
/**
 * Builds an XhrIo object from the request parameters.
 */
cljs_http.core.build_xhr = (function cljs_http$core$build_xhr(p__14230){
var map__14231 = p__14230;
var map__14231__$1 = cljs.core.__destructure_map.call(null,map__14231);
var request = map__14231__$1;
var with_credentials_QMARK_ = cljs.core.get.call(null,map__14231__$1,new cljs.core.Keyword(null,"with-credentials?","with-credentials?",-1773202222));
var default_headers = cljs.core.get.call(null,map__14231__$1,new cljs.core.Keyword(null,"default-headers","default-headers",-43146094));
var response_type = cljs.core.get.call(null,map__14231__$1,new cljs.core.Keyword(null,"response-type","response-type",-1493770458));
var timeout = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"timeout","timeout",-318625318).cljs$core$IFn$_invoke$arity$1(request);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})();
var send_credentials = (((with_credentials_QMARK_ == null))?true:with_credentials_QMARK_);
var G__14232 = (new goog.net.XhrIo());
cljs_http.core.apply_default_headers_BANG_.call(null,G__14232,default_headers);

cljs_http.core.apply_response_type_BANG_.call(null,G__14232,response_type);

G__14232.setTimeoutInterval(timeout);

G__14232.setWithCredentials(send_credentials);

return G__14232;
});
cljs_http.core.error_kw = cljs.core.PersistentHashMap.fromArrays([(0),(7),(1),(4),(6),(3),(2),(9),(5),(8)],[new cljs.core.Keyword(null,"no-error","no-error",1984610064),new cljs.core.Keyword(null,"abort","abort",521193198),new cljs.core.Keyword(null,"access-denied","access-denied",959449406),new cljs.core.Keyword(null,"custom-error","custom-error",-1565161123),new cljs.core.Keyword(null,"http-error","http-error",-1040049553),new cljs.core.Keyword(null,"ff-silent-error","ff-silent-error",189390514),new cljs.core.Keyword(null,"file-not-found","file-not-found",-65398940),new cljs.core.Keyword(null,"offline","offline",-107631935),new cljs.core.Keyword(null,"exception","exception",-335277064),new cljs.core.Keyword(null,"timeout","timeout",-318625318)]);
/**
 * Execute the HTTP request corresponding to the given Ring request
 *   map and return a core.async channel.
 */
cljs_http.core.xhr = (function cljs_http$core$xhr(p__14233){
var map__14234 = p__14233;
var map__14234__$1 = cljs.core.__destructure_map.call(null,map__14234);
var request = map__14234__$1;
var request_method = cljs.core.get.call(null,map__14234__$1,new cljs.core.Keyword(null,"request-method","request-method",1764796830));
var headers = cljs.core.get.call(null,map__14234__$1,new cljs.core.Keyword(null,"headers","headers",-835030129));
var body = cljs.core.get.call(null,map__14234__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var cancel = cljs.core.get.call(null,map__14234__$1,new cljs.core.Keyword(null,"cancel","cancel",-1964088360));
var progress = cljs.core.get.call(null,map__14234__$1,new cljs.core.Keyword(null,"progress","progress",244323547));
var channel = cljs.core.async.chan.call(null);
var request_url = cljs_http.util.build_url.call(null,request);
var method = cljs.core.name.call(null,(function (){var or__5002__auto__ = request_method;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"get","get",1683182755);
}
})());
var headers__$1 = cljs_http.util.build_headers.call(null,headers);
var xhr = cljs_http.core.build_xhr.call(null,request);
cljs.core.swap_BANG_.call(null,cljs_http.core.pending_requests,cljs.core.assoc,channel,xhr);

xhr.listen(goog.net.EventType.COMPLETE,(function (evt){
var target = evt.target;
var response = new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"status","status",-1997798413),target.getStatus(),new cljs.core.Keyword(null,"success","success",1890645906),target.isSuccess(),new cljs.core.Keyword(null,"body","body",-2049205669),target.getResponse(),new cljs.core.Keyword(null,"headers","headers",-835030129),cljs_http.util.parse_headers.call(null,target.getAllResponseHeaders()),new cljs.core.Keyword(null,"trace-redirects","trace-redirects",-1149427907),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [request_url,target.getLastUri()], null),new cljs.core.Keyword(null,"error-code","error-code",180497232),cljs_http.core.error_kw.call(null,target.getLastErrorCode()),new cljs.core.Keyword(null,"error-text","error-text",2021893718),target.getLastError()], null);
if((!(cljs_http.core.aborted_QMARK_.call(null,xhr)))){
cljs.core.async.put_BANG_.call(null,channel,response);
} else {
}

cljs.core.swap_BANG_.call(null,cljs_http.core.pending_requests,cljs.core.dissoc,channel);

if(cljs.core.truth_(cancel)){
cljs.core.async.close_BANG_.call(null,cancel);
} else {
}

return cljs.core.async.close_BANG_.call(null,channel);
}));

if(cljs.core.truth_(progress)){
var listener_14257 = (function (direction,evt){
return cljs.core.async.put_BANG_.call(null,progress,cljs.core.merge.call(null,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"direction","direction",-633359395),direction,new cljs.core.Keyword(null,"loaded","loaded",-1246482293),evt.loaded], null),(cljs.core.truth_(evt.lengthComputable)?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"total","total",1916810418),evt.total], null):null)));
});
var G__14235_14258 = xhr;
G__14235_14258.setProgressEventsEnabled(true);

G__14235_14258.listen(goog.net.EventType.UPLOAD_PROGRESS,cljs.core.partial.call(null,listener_14257,new cljs.core.Keyword(null,"upload","upload",-255769218)));

G__14235_14258.listen(goog.net.EventType.DOWNLOAD_PROGRESS,cljs.core.partial.call(null,listener_14257,new cljs.core.Keyword(null,"download","download",-300081668)));

} else {
}

xhr.send(request_url,method,body,headers__$1);

if(cljs.core.truth_(cancel)){
var c__12327__auto___14259 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_14246){
var state_val_14247 = (state_14246[(1)]);
if((state_val_14247 === (1))){
var state_14246__$1 = state_14246;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_14246__$1,(2),cancel);
} else {
if((state_val_14247 === (2))){
var inst_14237 = (state_14246[(2)]);
var inst_14238 = xhr.isComplete();
var inst_14239 = cljs.core.not.call(null,inst_14238);
var state_14246__$1 = (function (){var statearr_14248 = state_14246;
(statearr_14248[(7)] = inst_14237);

return statearr_14248;
})();
if(inst_14239){
var statearr_14249_14260 = state_14246__$1;
(statearr_14249_14260[(1)] = (3));

} else {
var statearr_14250_14261 = state_14246__$1;
(statearr_14250_14261[(1)] = (4));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14247 === (3))){
var inst_14241 = xhr.abort();
var state_14246__$1 = state_14246;
var statearr_14251_14262 = state_14246__$1;
(statearr_14251_14262[(2)] = inst_14241);

(statearr_14251_14262[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14247 === (4))){
var state_14246__$1 = state_14246;
var statearr_14252_14263 = state_14246__$1;
(statearr_14252_14263[(2)] = null);

(statearr_14252_14263[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14247 === (5))){
var inst_14244 = (state_14246[(2)]);
var state_14246__$1 = state_14246;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_14246__$1,inst_14244);
} else {
return null;
}
}
}
}
}
});
return (function() {
var cljs_http$core$xhr_$_state_machine__12231__auto__ = null;
var cljs_http$core$xhr_$_state_machine__12231__auto____0 = (function (){
var statearr_14253 = [null,null,null,null,null,null,null,null];
(statearr_14253[(0)] = cljs_http$core$xhr_$_state_machine__12231__auto__);

(statearr_14253[(1)] = (1));

return statearr_14253;
});
var cljs_http$core$xhr_$_state_machine__12231__auto____1 = (function (state_14246){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_14246);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e14254){if((e14254 instanceof Object)){
var ex__12234__auto__ = e14254;
var statearr_14255_14264 = state_14246;
(statearr_14255_14264[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_14246);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e14254;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14265 = state_14246;
state_14246 = G__14265;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs_http$core$xhr_$_state_machine__12231__auto__ = function(state_14246){
switch(arguments.length){
case 0:
return cljs_http$core$xhr_$_state_machine__12231__auto____0.call(this);
case 1:
return cljs_http$core$xhr_$_state_machine__12231__auto____1.call(this,state_14246);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs_http$core$xhr_$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs_http$core$xhr_$_state_machine__12231__auto____0;
cljs_http$core$xhr_$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs_http$core$xhr_$_state_machine__12231__auto____1;
return cljs_http$core$xhr_$_state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_14256 = f__12328__auto__.call(null);
(statearr_14256[(6)] = c__12327__auto___14259);

return statearr_14256;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));

} else {
}

return channel;
});
/**
 * Execute the JSONP request corresponding to the given Ring request
 *   map and return a core.async channel.
 */
cljs_http.core.jsonp = (function cljs_http$core$jsonp(p__14266){
var map__14267 = p__14266;
var map__14267__$1 = cljs.core.__destructure_map.call(null,map__14267);
var request = map__14267__$1;
var timeout = cljs.core.get.call(null,map__14267__$1,new cljs.core.Keyword(null,"timeout","timeout",-318625318));
var callback_name = cljs.core.get.call(null,map__14267__$1,new cljs.core.Keyword(null,"callback-name","callback-name",336964714));
var cancel = cljs.core.get.call(null,map__14267__$1,new cljs.core.Keyword(null,"cancel","cancel",-1964088360));
var keywordize_keys_QMARK_ = cljs.core.get.call(null,map__14267__$1,new cljs.core.Keyword(null,"keywordize-keys?","keywordize-keys?",-254545987),true);
var channel = cljs.core.async.chan.call(null);
var jsonp = (new goog.net.Jsonp(cljs_http.util.build_url.call(null,request),callback_name));
jsonp.setRequestTimeout(timeout);

var req_14279 = jsonp.send(null,(function cljs_http$core$jsonp_$_success_callback(data){
var response = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"status","status",-1997798413),(200),new cljs.core.Keyword(null,"success","success",1890645906),true,new cljs.core.Keyword(null,"body","body",-2049205669),cljs.core.js__GT_clj.call(null,data,new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),keywordize_keys_QMARK_)], null);
cljs.core.async.put_BANG_.call(null,channel,response);

cljs.core.swap_BANG_.call(null,cljs_http.core.pending_requests,cljs.core.dissoc,channel);

if(cljs.core.truth_(cancel)){
cljs.core.async.close_BANG_.call(null,cancel);
} else {
}

return cljs.core.async.close_BANG_.call(null,channel);
}),(function cljs_http$core$jsonp_$_error_callback(){
cljs.core.swap_BANG_.call(null,cljs_http.core.pending_requests,cljs.core.dissoc,channel);

if(cljs.core.truth_(cancel)){
cljs.core.async.close_BANG_.call(null,cancel);
} else {
}

return cljs.core.async.close_BANG_.call(null,channel);
}));
cljs.core.swap_BANG_.call(null,cljs_http.core.pending_requests,cljs.core.assoc,channel,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"jsonp","jsonp",226119588),jsonp,new cljs.core.Keyword(null,"request","request",1772954723),req_14279], null));

if(cljs.core.truth_(cancel)){
var c__12327__auto___14280 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_14272){
var state_val_14273 = (state_14272[(1)]);
if((state_val_14273 === (1))){
var state_14272__$1 = state_14272;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_14272__$1,(2),cancel);
} else {
if((state_val_14273 === (2))){
var inst_14269 = (state_14272[(2)]);
var inst_14270 = jsonp.cancel(req_14279);
var state_14272__$1 = (function (){var statearr_14274 = state_14272;
(statearr_14274[(7)] = inst_14269);

return statearr_14274;
})();
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_14272__$1,inst_14270);
} else {
return null;
}
}
});
return (function() {
var cljs_http$core$jsonp_$_state_machine__12231__auto__ = null;
var cljs_http$core$jsonp_$_state_machine__12231__auto____0 = (function (){
var statearr_14275 = [null,null,null,null,null,null,null,null];
(statearr_14275[(0)] = cljs_http$core$jsonp_$_state_machine__12231__auto__);

(statearr_14275[(1)] = (1));

return statearr_14275;
});
var cljs_http$core$jsonp_$_state_machine__12231__auto____1 = (function (state_14272){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_14272);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e14276){if((e14276 instanceof Object)){
var ex__12234__auto__ = e14276;
var statearr_14277_14281 = state_14272;
(statearr_14277_14281[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_14272);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e14276;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14282 = state_14272;
state_14272 = G__14282;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs_http$core$jsonp_$_state_machine__12231__auto__ = function(state_14272){
switch(arguments.length){
case 0:
return cljs_http$core$jsonp_$_state_machine__12231__auto____0.call(this);
case 1:
return cljs_http$core$jsonp_$_state_machine__12231__auto____1.call(this,state_14272);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs_http$core$jsonp_$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs_http$core$jsonp_$_state_machine__12231__auto____0;
cljs_http$core$jsonp_$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs_http$core$jsonp_$_state_machine__12231__auto____1;
return cljs_http$core$jsonp_$_state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_14278 = f__12328__auto__.call(null);
(statearr_14278[(6)] = c__12327__auto___14280);

return statearr_14278;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));

} else {
}

return channel;
});
/**
 * Execute the HTTP request corresponding to the given Ring request
 *   map and return a core.async channel.
 */
cljs_http.core.request = (function cljs_http$core$request(p__14283){
var map__14284 = p__14283;
var map__14284__$1 = cljs.core.__destructure_map.call(null,map__14284);
var request = map__14284__$1;
var request_method = cljs.core.get.call(null,map__14284__$1,new cljs.core.Keyword(null,"request-method","request-method",1764796830));
if(cljs.core._EQ_.call(null,request_method,new cljs.core.Keyword(null,"jsonp","jsonp",226119588))){
return cljs_http.core.jsonp.call(null,request);
} else {
return cljs_http.core.xhr.call(null,request);
}
});

//# sourceMappingURL=core.js.map
