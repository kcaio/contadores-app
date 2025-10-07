// Compiled by ClojureScript 1.11.132 {:optimizations :none}
goog.provide('contadores_app.core');
goog.require('cljs.core');
goog.require('reagent.core');
goog.require('reagent.dom');
goog.require('cljs_http.client');
goog.require('cljs.core.async');
contadores_app.core.contadores = reagent.core.atom.call(null,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"a","a",-2123407586),(0),new cljs.core.Keyword(null,"b","b",1482224470),(0)], null));
contadores_app.core.contador_ativo = reagent.core.atom.call(null,new cljs.core.Keyword(null,"a","a",-2123407586));
contadores_app.core.carregando = reagent.core.atom.call(null,false);
contadores_app.core.api_base = "http://localhost:3000";
contadores_app.core.buscar_contadores_BANG_ = (function contadores_app$core$buscar_contadores_BANG_(){
var c__12327__auto__ = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_15032){
var state_val_15033 = (state_15032[(1)]);
if((state_val_15033 === (7))){
var inst_15027 = (state_15032[(2)]);
var state_15032__$1 = state_15032;
var statearr_15034_15075 = state_15032__$1;
(statearr_15034_15075[(2)] = inst_15027);

(statearr_15034_15075[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (20))){
var inst_15008 = (state_15032[(7)]);
var inst_15013 = cljs.core.reset_BANG_.call(null,contadores_app.core.contador_ativo,inst_15008);
var state_15032__$1 = state_15032;
var statearr_15035_15076 = state_15032__$1;
(statearr_15035_15076[(2)] = inst_15013);

(statearr_15035_15076[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (1))){
var inst_14961 = [contadores_app.core.api_base,"/contadores"].join('');
var inst_14962 = cljs_http.client.get.call(null,inst_14961);
var state_15032__$1 = state_15032;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_15032__$1,(2),inst_14962);
} else {
if((state_val_15033 === (4))){
var state_15032__$1 = state_15032;
var statearr_15036_15077 = state_15032__$1;
(statearr_15036_15077[(2)] = null);

(statearr_15036_15077[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (15))){
var state_15032__$1 = state_15032;
var statearr_15040_15078 = state_15032__$1;
(statearr_15040_15078[(2)] = null);

(statearr_15040_15078[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (21))){
var state_15032__$1 = state_15032;
var statearr_15041_15079 = state_15032__$1;
(statearr_15041_15079[(2)] = null);

(statearr_15041_15079[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (13))){
var inst_14976 = (state_15032[(8)]);
var inst_14977 = (state_15032[(9)]);
var inst_14975 = (state_15032[(10)]);
var inst_14978 = (state_15032[(11)]);
var inst_14993 = (state_15032[(2)]);
var inst_14994 = (inst_14978 + (1));
var tmp15037 = inst_14976;
var tmp15038 = inst_14977;
var tmp15039 = inst_14975;
var inst_14975__$1 = tmp15039;
var inst_14976__$1 = tmp15037;
var inst_14977__$1 = tmp15038;
var inst_14978__$1 = inst_14994;
var state_15032__$1 = (function (){var statearr_15042 = state_15032;
(statearr_15042[(8)] = inst_14976__$1);

(statearr_15042[(9)] = inst_14977__$1);

(statearr_15042[(10)] = inst_14975__$1);

(statearr_15042[(11)] = inst_14978__$1);

(statearr_15042[(12)] = inst_14993);

return statearr_15042;
})();
var statearr_15043_15080 = state_15032__$1;
(statearr_15043_15080[(2)] = null);

(statearr_15043_15080[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (22))){
var inst_14997 = (state_15032[(13)]);
var inst_15016 = (state_15032[(2)]);
var inst_15017 = cljs.core.next.call(null,inst_14997);
var inst_14975 = inst_15017;
var inst_14976 = null;
var inst_14977 = (0);
var inst_14978 = (0);
var state_15032__$1 = (function (){var statearr_15044 = state_15032;
(statearr_15044[(14)] = inst_15016);

(statearr_15044[(8)] = inst_14976);

(statearr_15044[(9)] = inst_14977);

(statearr_15044[(10)] = inst_14975);

(statearr_15044[(11)] = inst_14978);

return statearr_15044;
})();
var statearr_15045_15081 = state_15032__$1;
(statearr_15045_15081[(2)] = null);

(statearr_15045_15081[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (6))){
var inst_14977 = (state_15032[(9)]);
var inst_14978 = (state_15032[(11)]);
var inst_14980 = (inst_14978 < inst_14977);
var inst_14981 = inst_14980;
var state_15032__$1 = state_15032;
if(cljs.core.truth_(inst_14981)){
var statearr_15046_15082 = state_15032__$1;
(statearr_15046_15082[(1)] = (8));

} else {
var statearr_15047_15083 = state_15032__$1;
(statearr_15047_15083[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (17))){
var inst_14997 = (state_15032[(13)]);
var inst_15001 = cljs.core.chunk_first.call(null,inst_14997);
var inst_15002 = cljs.core.chunk_rest.call(null,inst_14997);
var inst_15003 = cljs.core.count.call(null,inst_15001);
var inst_14975 = inst_15002;
var inst_14976 = inst_15001;
var inst_14977 = inst_15003;
var inst_14978 = (0);
var state_15032__$1 = (function (){var statearr_15048 = state_15032;
(statearr_15048[(8)] = inst_14976);

(statearr_15048[(9)] = inst_14977);

(statearr_15048[(10)] = inst_14975);

(statearr_15048[(11)] = inst_14978);

return statearr_15048;
})();
var statearr_15049_15084 = state_15032__$1;
(statearr_15049_15084[(2)] = null);

(statearr_15049_15084[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (3))){
var inst_14964 = (state_15032[(15)]);
var inst_14972 = new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(inst_14964);
var inst_14973 = new cljs.core.Keyword(null,"contadores","contadores",1103634650).cljs$core$IFn$_invoke$arity$1(inst_14972);
var inst_14974 = cljs.core.seq.call(null,inst_14973);
var inst_14975 = inst_14974;
var inst_14976 = null;
var inst_14977 = (0);
var inst_14978 = (0);
var state_15032__$1 = (function (){var statearr_15050 = state_15032;
(statearr_15050[(8)] = inst_14976);

(statearr_15050[(9)] = inst_14977);

(statearr_15050[(10)] = inst_14975);

(statearr_15050[(11)] = inst_14978);

return statearr_15050;
})();
var statearr_15051_15085 = state_15032__$1;
(statearr_15051_15085[(2)] = null);

(statearr_15051_15085[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (12))){
var state_15032__$1 = state_15032;
var statearr_15052_15086 = state_15032__$1;
(statearr_15052_15086[(2)] = null);

(statearr_15052_15086[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (2))){
var inst_14964 = (state_15032[(15)]);
var inst_14964__$1 = (state_15032[(2)]);
var inst_14965 = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(inst_14964__$1);
var inst_14966 = cljs.core._EQ_.call(null,(200),inst_14965);
var state_15032__$1 = (function (){var statearr_15053 = state_15032;
(statearr_15053[(15)] = inst_14964__$1);

return statearr_15053;
})();
if(inst_14966){
var statearr_15054_15087 = state_15032__$1;
(statearr_15054_15087[(1)] = (3));

} else {
var statearr_15055_15088 = state_15032__$1;
(statearr_15055_15088[(1)] = (4));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (19))){
var inst_15020 = (state_15032[(2)]);
var state_15032__$1 = state_15032;
var statearr_15056_15089 = state_15032__$1;
(statearr_15056_15089[(2)] = inst_15020);

(statearr_15056_15089[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (11))){
var inst_14985 = (state_15032[(16)]);
var inst_14990 = cljs.core.reset_BANG_.call(null,contadores_app.core.contador_ativo,inst_14985);
var state_15032__$1 = state_15032;
var statearr_15057_15090 = state_15032__$1;
(statearr_15057_15090[(2)] = inst_14990);

(statearr_15057_15090[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (9))){
var inst_14997 = (state_15032[(13)]);
var inst_14975 = (state_15032[(10)]);
var inst_14997__$1 = cljs.core.seq.call(null,inst_14975);
var state_15032__$1 = (function (){var statearr_15058 = state_15032;
(statearr_15058[(13)] = inst_14997__$1);

return statearr_15058;
})();
if(inst_14997__$1){
var statearr_15059_15091 = state_15032__$1;
(statearr_15059_15091[(1)] = (14));

} else {
var statearr_15060_15092 = state_15032__$1;
(statearr_15060_15092[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (5))){
var inst_15030 = (state_15032[(2)]);
var state_15032__$1 = state_15032;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_15032__$1,inst_15030);
} else {
if((state_val_15033 === (14))){
var inst_14997 = (state_15032[(13)]);
var inst_14999 = cljs.core.chunked_seq_QMARK_.call(null,inst_14997);
var state_15032__$1 = state_15032;
if(inst_14999){
var statearr_15061_15093 = state_15032__$1;
(statearr_15061_15093[(1)] = (17));

} else {
var statearr_15062_15094 = state_15032__$1;
(statearr_15062_15094[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (16))){
var inst_15023 = (state_15032[(2)]);
var state_15032__$1 = state_15032;
var statearr_15063_15095 = state_15032__$1;
(statearr_15063_15095[(2)] = inst_15023);

(statearr_15063_15095[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (10))){
var inst_15025 = (state_15032[(2)]);
var state_15032__$1 = state_15032;
var statearr_15064_15096 = state_15032__$1;
(statearr_15064_15096[(2)] = inst_15025);

(statearr_15064_15096[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (18))){
var inst_14997 = (state_15032[(13)]);
var inst_15008 = (state_15032[(7)]);
var inst_15006 = cljs.core.first.call(null,inst_14997);
var inst_15007 = new cljs.core.Keyword(null,"nome","nome",1100401122).cljs$core$IFn$_invoke$arity$1(inst_15006);
var inst_15008__$1 = cljs.core.keyword.call(null,inst_15007);
var inst_15009 = new cljs.core.Keyword(null,"valor","valor",-957162173).cljs$core$IFn$_invoke$arity$1(inst_15006);
var inst_15010 = new cljs.core.Keyword(null,"ativo","ativo",-757128626).cljs$core$IFn$_invoke$arity$1(inst_15006);
var inst_15011 = cljs.core.swap_BANG_.call(null,contadores_app.core.contadores,cljs.core.assoc,inst_15008__$1,inst_15009);
var state_15032__$1 = (function (){var statearr_15065 = state_15032;
(statearr_15065[(17)] = inst_15011);

(statearr_15065[(7)] = inst_15008__$1);

return statearr_15065;
})();
if(cljs.core.truth_(inst_15010)){
var statearr_15066_15097 = state_15032__$1;
(statearr_15066_15097[(1)] = (20));

} else {
var statearr_15067_15098 = state_15032__$1;
(statearr_15067_15098[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15033 === (8))){
var inst_14976 = (state_15032[(8)]);
var inst_14978 = (state_15032[(11)]);
var inst_14985 = (state_15032[(16)]);
var inst_14983 = cljs.core._nth.call(null,inst_14976,inst_14978);
var inst_14984 = new cljs.core.Keyword(null,"nome","nome",1100401122).cljs$core$IFn$_invoke$arity$1(inst_14983);
var inst_14985__$1 = cljs.core.keyword.call(null,inst_14984);
var inst_14986 = new cljs.core.Keyword(null,"valor","valor",-957162173).cljs$core$IFn$_invoke$arity$1(inst_14983);
var inst_14987 = new cljs.core.Keyword(null,"ativo","ativo",-757128626).cljs$core$IFn$_invoke$arity$1(inst_14983);
var inst_14988 = cljs.core.swap_BANG_.call(null,contadores_app.core.contadores,cljs.core.assoc,inst_14985__$1,inst_14986);
var state_15032__$1 = (function (){var statearr_15068 = state_15032;
(statearr_15068[(18)] = inst_14988);

(statearr_15068[(16)] = inst_14985__$1);

return statearr_15068;
})();
if(cljs.core.truth_(inst_14987)){
var statearr_15069_15099 = state_15032__$1;
(statearr_15069_15099[(1)] = (11));

} else {
var statearr_15070_15100 = state_15032__$1;
(statearr_15070_15100[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var contadores_app$core$buscar_contadores_BANG__$_state_machine__12231__auto__ = null;
var contadores_app$core$buscar_contadores_BANG__$_state_machine__12231__auto____0 = (function (){
var statearr_15071 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_15071[(0)] = contadores_app$core$buscar_contadores_BANG__$_state_machine__12231__auto__);

(statearr_15071[(1)] = (1));

return statearr_15071;
});
var contadores_app$core$buscar_contadores_BANG__$_state_machine__12231__auto____1 = (function (state_15032){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_15032);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e15072){if((e15072 instanceof Object)){
var ex__12234__auto__ = e15072;
var statearr_15073_15101 = state_15032;
(statearr_15073_15101[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_15032);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e15072;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15102 = state_15032;
state_15032 = G__15102;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
contadores_app$core$buscar_contadores_BANG__$_state_machine__12231__auto__ = function(state_15032){
switch(arguments.length){
case 0:
return contadores_app$core$buscar_contadores_BANG__$_state_machine__12231__auto____0.call(this);
case 1:
return contadores_app$core$buscar_contadores_BANG__$_state_machine__12231__auto____1.call(this,state_15032);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
contadores_app$core$buscar_contadores_BANG__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = contadores_app$core$buscar_contadores_BANG__$_state_machine__12231__auto____0;
contadores_app$core$buscar_contadores_BANG__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = contadores_app$core$buscar_contadores_BANG__$_state_machine__12231__auto____1;
return contadores_app$core$buscar_contadores_BANG__$_state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_15074 = f__12328__auto__.call(null);
(statearr_15074[(6)] = c__12327__auto__);

return statearr_15074;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));

return c__12327__auto__;
});
contadores_app.core.incrementar_contador_ativo_BANG_ = (function contadores_app$core$incrementar_contador_ativo_BANG_(){
cljs.core.reset_BANG_.call(null,contadores_app.core.carregando,true);

var c__12327__auto__ = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_15124){
var state_val_15125 = (state_15124[(1)]);
if((state_val_15125 === (1))){
var inst_15103 = [contadores_app.core.api_base,"/incrementar"].join('');
var inst_15104 = [new cljs.core.Keyword(null,"json-params","json-params",-1112693596)];
var inst_15105 = [new cljs.core.Keyword(null,"contador","contador",979472557)];
var inst_15106 = cljs.core.deref.call(null,contadores_app.core.contador_ativo);
var inst_15107 = cljs.core.name.call(null,inst_15106);
var inst_15108 = [inst_15107];
var inst_15109 = cljs.core.PersistentHashMap.fromArrays(inst_15105,inst_15108);
var inst_15110 = [inst_15109];
var inst_15111 = cljs.core.PersistentHashMap.fromArrays(inst_15104,inst_15110);
var inst_15112 = cljs_http.client.post.call(null,inst_15103,inst_15111);
var state_15124__$1 = state_15124;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_15124__$1,(2),inst_15112);
} else {
if((state_val_15125 === (2))){
var inst_15114 = (state_15124[(2)]);
var inst_15115 = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(inst_15114);
var inst_15116 = cljs.core._EQ_.call(null,(200),inst_15115);
var state_15124__$1 = state_15124;
if(inst_15116){
var statearr_15126_15135 = state_15124__$1;
(statearr_15126_15135[(1)] = (3));

} else {
var statearr_15127_15136 = state_15124__$1;
(statearr_15127_15136[(1)] = (4));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15125 === (3))){
var inst_15118 = contadores_app.core.buscar_contadores_BANG_.call(null);
var state_15124__$1 = state_15124;
var statearr_15128_15137 = state_15124__$1;
(statearr_15128_15137[(2)] = inst_15118);

(statearr_15128_15137[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15125 === (4))){
var state_15124__$1 = state_15124;
var statearr_15129_15138 = state_15124__$1;
(statearr_15129_15138[(2)] = null);

(statearr_15129_15138[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15125 === (5))){
var inst_15121 = (state_15124[(2)]);
var inst_15122 = cljs.core.reset_BANG_.call(null,contadores_app.core.carregando,false);
var state_15124__$1 = (function (){var statearr_15130 = state_15124;
(statearr_15130[(7)] = inst_15121);

return statearr_15130;
})();
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_15124__$1,inst_15122);
} else {
return null;
}
}
}
}
}
});
return (function() {
var contadores_app$core$incrementar_contador_ativo_BANG__$_state_machine__12231__auto__ = null;
var contadores_app$core$incrementar_contador_ativo_BANG__$_state_machine__12231__auto____0 = (function (){
var statearr_15131 = [null,null,null,null,null,null,null,null];
(statearr_15131[(0)] = contadores_app$core$incrementar_contador_ativo_BANG__$_state_machine__12231__auto__);

(statearr_15131[(1)] = (1));

return statearr_15131;
});
var contadores_app$core$incrementar_contador_ativo_BANG__$_state_machine__12231__auto____1 = (function (state_15124){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_15124);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e15132){if((e15132 instanceof Object)){
var ex__12234__auto__ = e15132;
var statearr_15133_15139 = state_15124;
(statearr_15133_15139[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_15124);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e15132;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15140 = state_15124;
state_15124 = G__15140;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
contadores_app$core$incrementar_contador_ativo_BANG__$_state_machine__12231__auto__ = function(state_15124){
switch(arguments.length){
case 0:
return contadores_app$core$incrementar_contador_ativo_BANG__$_state_machine__12231__auto____0.call(this);
case 1:
return contadores_app$core$incrementar_contador_ativo_BANG__$_state_machine__12231__auto____1.call(this,state_15124);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
contadores_app$core$incrementar_contador_ativo_BANG__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = contadores_app$core$incrementar_contador_ativo_BANG__$_state_machine__12231__auto____0;
contadores_app$core$incrementar_contador_ativo_BANG__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = contadores_app$core$incrementar_contador_ativo_BANG__$_state_machine__12231__auto____1;
return contadores_app$core$incrementar_contador_ativo_BANG__$_state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_15134 = f__12328__auto__.call(null);
(statearr_15134[(6)] = c__12327__auto__);

return statearr_15134;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));

return c__12327__auto__;
});
contadores_app.core.resetar_contador_ativo_BANG_ = (function contadores_app$core$resetar_contador_ativo_BANG_(){
cljs.core.reset_BANG_.call(null,contadores_app.core.carregando,true);

var c__12327__auto__ = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_15162){
var state_val_15163 = (state_15162[(1)]);
if((state_val_15163 === (1))){
var inst_15141 = [contadores_app.core.api_base,"/resetar"].join('');
var inst_15142 = [new cljs.core.Keyword(null,"json-params","json-params",-1112693596)];
var inst_15143 = [new cljs.core.Keyword(null,"contador","contador",979472557)];
var inst_15144 = cljs.core.deref.call(null,contadores_app.core.contador_ativo);
var inst_15145 = cljs.core.name.call(null,inst_15144);
var inst_15146 = [inst_15145];
var inst_15147 = cljs.core.PersistentHashMap.fromArrays(inst_15143,inst_15146);
var inst_15148 = [inst_15147];
var inst_15149 = cljs.core.PersistentHashMap.fromArrays(inst_15142,inst_15148);
var inst_15150 = cljs_http.client.post.call(null,inst_15141,inst_15149);
var state_15162__$1 = state_15162;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_15162__$1,(2),inst_15150);
} else {
if((state_val_15163 === (2))){
var inst_15152 = (state_15162[(2)]);
var inst_15153 = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(inst_15152);
var inst_15154 = cljs.core._EQ_.call(null,(200),inst_15153);
var state_15162__$1 = state_15162;
if(inst_15154){
var statearr_15164_15173 = state_15162__$1;
(statearr_15164_15173[(1)] = (3));

} else {
var statearr_15165_15174 = state_15162__$1;
(statearr_15165_15174[(1)] = (4));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15163 === (3))){
var inst_15156 = contadores_app.core.buscar_contadores_BANG_.call(null);
var state_15162__$1 = state_15162;
var statearr_15166_15175 = state_15162__$1;
(statearr_15166_15175[(2)] = inst_15156);

(statearr_15166_15175[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15163 === (4))){
var state_15162__$1 = state_15162;
var statearr_15167_15176 = state_15162__$1;
(statearr_15167_15176[(2)] = null);

(statearr_15167_15176[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15163 === (5))){
var inst_15159 = (state_15162[(2)]);
var inst_15160 = cljs.core.reset_BANG_.call(null,contadores_app.core.carregando,false);
var state_15162__$1 = (function (){var statearr_15168 = state_15162;
(statearr_15168[(7)] = inst_15159);

return statearr_15168;
})();
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_15162__$1,inst_15160);
} else {
return null;
}
}
}
}
}
});
return (function() {
var contadores_app$core$resetar_contador_ativo_BANG__$_state_machine__12231__auto__ = null;
var contadores_app$core$resetar_contador_ativo_BANG__$_state_machine__12231__auto____0 = (function (){
var statearr_15169 = [null,null,null,null,null,null,null,null];
(statearr_15169[(0)] = contadores_app$core$resetar_contador_ativo_BANG__$_state_machine__12231__auto__);

(statearr_15169[(1)] = (1));

return statearr_15169;
});
var contadores_app$core$resetar_contador_ativo_BANG__$_state_machine__12231__auto____1 = (function (state_15162){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_15162);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e15170){if((e15170 instanceof Object)){
var ex__12234__auto__ = e15170;
var statearr_15171_15177 = state_15162;
(statearr_15171_15177[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_15162);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e15170;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15178 = state_15162;
state_15162 = G__15178;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
contadores_app$core$resetar_contador_ativo_BANG__$_state_machine__12231__auto__ = function(state_15162){
switch(arguments.length){
case 0:
return contadores_app$core$resetar_contador_ativo_BANG__$_state_machine__12231__auto____0.call(this);
case 1:
return contadores_app$core$resetar_contador_ativo_BANG__$_state_machine__12231__auto____1.call(this,state_15162);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
contadores_app$core$resetar_contador_ativo_BANG__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = contadores_app$core$resetar_contador_ativo_BANG__$_state_machine__12231__auto____0;
contadores_app$core$resetar_contador_ativo_BANG__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = contadores_app$core$resetar_contador_ativo_BANG__$_state_machine__12231__auto____1;
return contadores_app$core$resetar_contador_ativo_BANG__$_state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_15172 = f__12328__auto__.call(null);
(statearr_15172[(6)] = c__12327__auto__);

return statearr_15172;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));

return c__12327__auto__;
});
contadores_app.core.alternar_contador = (function contadores_app$core$alternar_contador(){
var novo_contador = ((cljs.core._EQ_.call(null,cljs.core.deref.call(null,contadores_app.core.contador_ativo),new cljs.core.Keyword(null,"a","a",-2123407586)))?new cljs.core.Keyword(null,"b","b",1482224470):new cljs.core.Keyword(null,"a","a",-2123407586));
var c__12327__auto__ = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_15199){
var state_val_15200 = (state_15199[(1)]);
if((state_val_15200 === (1))){
var inst_15179 = [contadores_app.core.api_base,"/alternar-ativo"].join('');
var inst_15180 = [new cljs.core.Keyword(null,"json-params","json-params",-1112693596)];
var inst_15181 = [new cljs.core.Keyword(null,"contador","contador",979472557)];
var inst_15182 = cljs.core.name.call(null,novo_contador);
var inst_15183 = [inst_15182];
var inst_15184 = cljs.core.PersistentHashMap.fromArrays(inst_15181,inst_15183);
var inst_15185 = [inst_15184];
var inst_15186 = cljs.core.PersistentHashMap.fromArrays(inst_15180,inst_15185);
var inst_15187 = cljs_http.client.post.call(null,inst_15179,inst_15186);
var state_15199__$1 = state_15199;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_15199__$1,(2),inst_15187);
} else {
if((state_val_15200 === (2))){
var inst_15189 = (state_15199[(2)]);
var inst_15190 = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(inst_15189);
var inst_15191 = cljs.core._EQ_.call(null,(200),inst_15190);
var state_15199__$1 = state_15199;
if(inst_15191){
var statearr_15201_15210 = state_15199__$1;
(statearr_15201_15210[(1)] = (3));

} else {
var statearr_15202_15211 = state_15199__$1;
(statearr_15202_15211[(1)] = (4));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15200 === (3))){
var inst_15193 = cljs.core.reset_BANG_.call(null,contadores_app.core.contador_ativo,novo_contador);
var inst_15194 = contadores_app.core.buscar_contadores_BANG_.call(null);
var state_15199__$1 = (function (){var statearr_15203 = state_15199;
(statearr_15203[(7)] = inst_15193);

return statearr_15203;
})();
var statearr_15204_15212 = state_15199__$1;
(statearr_15204_15212[(2)] = inst_15194);

(statearr_15204_15212[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15200 === (4))){
var state_15199__$1 = state_15199;
var statearr_15205_15213 = state_15199__$1;
(statearr_15205_15213[(2)] = null);

(statearr_15205_15213[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15200 === (5))){
var inst_15197 = (state_15199[(2)]);
var state_15199__$1 = state_15199;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_15199__$1,inst_15197);
} else {
return null;
}
}
}
}
}
});
return (function() {
var contadores_app$core$alternar_contador_$_state_machine__12231__auto__ = null;
var contadores_app$core$alternar_contador_$_state_machine__12231__auto____0 = (function (){
var statearr_15206 = [null,null,null,null,null,null,null,null];
(statearr_15206[(0)] = contadores_app$core$alternar_contador_$_state_machine__12231__auto__);

(statearr_15206[(1)] = (1));

return statearr_15206;
});
var contadores_app$core$alternar_contador_$_state_machine__12231__auto____1 = (function (state_15199){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_15199);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e15207){if((e15207 instanceof Object)){
var ex__12234__auto__ = e15207;
var statearr_15208_15214 = state_15199;
(statearr_15208_15214[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_15199);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e15207;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__15215 = state_15199;
state_15199 = G__15215;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
contadores_app$core$alternar_contador_$_state_machine__12231__auto__ = function(state_15199){
switch(arguments.length){
case 0:
return contadores_app$core$alternar_contador_$_state_machine__12231__auto____0.call(this);
case 1:
return contadores_app$core$alternar_contador_$_state_machine__12231__auto____1.call(this,state_15199);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
contadores_app$core$alternar_contador_$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = contadores_app$core$alternar_contador_$_state_machine__12231__auto____0;
contadores_app$core$alternar_contador_$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = contadores_app$core$alternar_contador_$_state_machine__12231__auto____1;
return contadores_app$core$alternar_contador_$_state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_15209 = f__12328__auto__.call(null);
(statearr_15209[(6)] = c__12327__auto__);

return statearr_15209;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));

return c__12327__auto__;
});
contadores_app.core.seletor_contador = (function contadores_app$core$seletor_contador(){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.seletor-contador","div.seletor-contador",-1503926708),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),"Contador Ativo:"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.switch-container","div.switch-container",-377198436),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span.contador-label","span.contador-label",2010554736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.call(null,cljs.core.deref.call(null,contadores_app.core.contador_ativo),new cljs.core.Keyword(null,"a","a",-2123407586)))?"ativo":null)], null),"Contador A"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.switch-toggle","button.switch-toggle",877974931),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),contadores_app.core.alternar_contador,new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.deref.call(null,contadores_app.core.carregando),new cljs.core.Keyword(null,"title","title",636505583),((cljs.core._EQ_.call(null,cljs.core.deref.call(null,contadores_app.core.contador_ativo),new cljs.core.Keyword(null,"a","a",-2123407586)))?"Mudar para Contador B":"Mudar para Contador A")], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.switch-indicator","div.switch-indicator",-1438055218),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.call(null,cljs.core.deref.call(null,contadores_app.core.contador_ativo),new cljs.core.Keyword(null,"a","a",-2123407586)))?"pos-a":"pos-b")], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span.contador-label","span.contador-label",2010554736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.call(null,cljs.core.deref.call(null,contadores_app.core.contador_ativo),new cljs.core.Keyword(null,"b","b",1482224470)))?"ativo":null)], null),"Contador B"], null)], null)], null);
});
contadores_app.core.componente_contador = (function contadores_app$core$componente_contador(titulo,valor_chave){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.counter-wrapper","div.counter-wrapper",1113975619),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),titulo], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.counter-value","div.counter-value",561150308),cljs.core.get.call(null,cljs.core.deref.call(null,contadores_app.core.contadores),valor_chave,(0))], null)], null);
});
contadores_app.core.contadores_app = (function contadores_app$core$contadores_app(){
return new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.container","div.container",72419955),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),"Sistema de Contadores com Backend"], null),(cljs.core.truth_(cljs.core.deref.call(null,contadores_app.core.carregando))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.carregando","div.carregando",184034657),"\uD83D\uDD04 Processando..."], null):null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [contadores_app.core.seletor_contador], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.botoes-acao","div.botoes-acao",267556965),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.btn-incrementar","button.btn-incrementar",-1416862150),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),contadores_app.core.incrementar_contador_ativo_BANG_,new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core.deref.call(null,contadores_app.core.carregando),new cljs.core.Keyword(null,"title","title",636505583),["Incrementar ",cljs.core.name.call(null,cljs.core.deref.call(null,contadores_app.core.contador_ativo))].join('')], null),"Incrementar"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.btn-resetar","button.btn-resetar",1381161462),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),contadores_app.core.resetar_contador_ativo_BANG_,new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(function (){var or__5002__auto__ = cljs.core.deref.call(null,contadores_app.core.carregando);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (cljs.core.get.call(null,cljs.core.deref.call(null,contadores_app.core.contadores),cljs.core.deref.call(null,contadores_app.core.contador_ativo),(0)) === (0));
}
})(),new cljs.core.Keyword(null,"title","title",636505583),["Zerar ",cljs.core.name.call(null,cljs.core.deref.call(null,contadores_app.core.contador_ativo))].join('')], null),"Zerar Contador Ativo"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.contadores-display","div.contadores-display",1133868773),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [contadores_app.core.componente_contador,"Contador A",new cljs.core.Keyword(null,"a","a",-2123407586)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [contadores_app.core.componente_contador,"Contador B",new cljs.core.Keyword(null,"b","b",1482224470)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p.instrucoes","p.instrucoes",-2110792815),"Todos os dados s\u00E3o persistidos no banco Datomic!"], null)], null);
});
contadores_app.core.init_BANG_ = (function contadores_app$core$init_BANG_(){
return reagent.dom.render.call(null,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [contadores_app.core.contadores_app], null),document.getElementById("app"));
});
goog.exportSymbol('contadores_app.core.init_BANG_', contadores_app.core.init_BANG_);

//# sourceMappingURL=core.js.map
