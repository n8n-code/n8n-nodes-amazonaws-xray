import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Batch Get Traces",
					"value": "Batch Get Traces",
					"action": "Batch Get Traces",
					"description": "Retrieves a list of traces specified by ID. Each trace is a collection of segment documents that originates from a single request. Use <code>GetTraceSummaries</code> to get a list of trace IDs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/Traces"
						}
					}
				},
				{
					"name": "Create Group",
					"value": "Create Group",
					"action": "Create Group",
					"description": "Creates a group resource with a name and a filter expression. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CreateGroup"
						}
					}
				},
				{
					"name": "Create Sampling Rule",
					"value": "Create Sampling Rule",
					"action": "Create Sampling Rule",
					"description": "Creates a rule to control sampling behavior for instrumented applications. Services retrieve rules with <a href=\"https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingRules.html\">GetSamplingRules</a>, and evaluate each rule in ascending order of <i>priority</i> for each request. If a rule matches, the service records a trace, borrowing it from the reservoir size. After 10 seconds, the service reports back to X-Ray with <a href=\"https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html\">GetSamplingTargets</a> to get updated versions of each in-use rule. The updated rule contains a trace quota that the service can use instead of borrowing from the reservoir.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CreateSamplingRule"
						}
					}
				},
				{
					"name": "Delete Group",
					"value": "Delete Group",
					"action": "Delete Group",
					"description": "Deletes a group resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/DeleteGroup"
						}
					}
				},
				{
					"name": "Delete Resource Policy",
					"value": "Delete Resource Policy",
					"action": "Delete Resource Policy",
					"description": "Deletes a resource policy from the target Amazon Web Services account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/DeleteResourcePolicy"
						}
					}
				},
				{
					"name": "Delete Sampling Rule",
					"value": "Delete Sampling Rule",
					"action": "Delete Sampling Rule",
					"description": "Deletes a sampling rule.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/DeleteSamplingRule"
						}
					}
				},
				{
					"name": "Get Encryption Config",
					"value": "Get Encryption Config",
					"action": "Get Encryption Config",
					"description": "Retrieves the current encryption configuration for X-Ray data.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/EncryptionConfig"
						}
					}
				},
				{
					"name": "Get Group",
					"value": "Get Group",
					"action": "Get Group",
					"description": "Retrieves group resource details.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetGroup"
						}
					}
				},
				{
					"name": "Get Groups",
					"value": "Get Groups",
					"action": "Get Groups",
					"description": "Retrieves all active group details.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/Groups"
						}
					}
				},
				{
					"name": "Get Insight",
					"value": "Get Insight",
					"action": "Get Insight",
					"description": "Retrieves the summary information of an insight. This includes impact to clients and root cause services, the top anomalous services, the category, the state of the insight, and the start and end time of the insight.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/Insight"
						}
					}
				},
				{
					"name": "Get Insight Events",
					"value": "Get Insight Events",
					"action": "Get Insight Events",
					"description": "X-Ray reevaluates insights periodically until they're resolved, and records each intermediate state as an event. You can review an insight's events in the Impact Timeline on the Inspect page in the X-Ray console.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/InsightEvents"
						}
					}
				},
				{
					"name": "Get Insight Impact Graph",
					"value": "Get Insight Impact Graph",
					"action": "Get Insight Impact Graph",
					"description": "Retrieves a service graph structure filtered by the specified insight. The service graph is limited to only structural information. For a complete service graph, use this API with the GetServiceGraph API.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/InsightImpactGraph"
						}
					}
				},
				{
					"name": "Get Insight Summaries",
					"value": "Get Insight Summaries",
					"action": "Get Insight Summaries",
					"description": "Retrieves the summaries of all insights in the specified group matching the provided filter values.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/InsightSummaries"
						}
					}
				},
				{
					"name": "Get Sampling Rules",
					"value": "Get Sampling Rules",
					"action": "Get Sampling Rules",
					"description": "Retrieves all sampling rules.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetSamplingRules"
						}
					}
				},
				{
					"name": "Get Sampling Statistic Summaries",
					"value": "Get Sampling Statistic Summaries",
					"action": "Get Sampling Statistic Summaries",
					"description": "Retrieves information about recent sampling results for all sampling rules.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/SamplingStatisticSummaries"
						}
					}
				},
				{
					"name": "Get Sampling Targets",
					"value": "Get Sampling Targets",
					"action": "Get Sampling Targets",
					"description": "Requests a sampling quota for rules that the service is using to sample requests. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/SamplingTargets"
						}
					}
				},
				{
					"name": "Get Service Graph",
					"value": "Get Service Graph",
					"action": "Get Service Graph",
					"description": "Retrieves a document that describes services that process incoming requests, and downstream services that they call as a result. Root services process incoming requests and make calls to downstream services. Root services are applications that use the <a href=\"https://docs.aws.amazon.com/xray/index.html\">Amazon Web Services X-Ray SDK</a>. Downstream services can be other applications, Amazon Web Services resources, HTTP web APIs, or SQL databases.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ServiceGraph"
						}
					}
				},
				{
					"name": "Get Time Series Service Statistics",
					"value": "Get Time Series Service Statistics",
					"action": "Get Time Series Service Statistics",
					"description": "Get an aggregation of service statistics defined by a specific time range.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/TimeSeriesServiceStatistics"
						}
					}
				},
				{
					"name": "Get Trace Graph",
					"value": "Get Trace Graph",
					"action": "Get Trace Graph",
					"description": "Retrieves a service graph for one or more specific trace IDs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/TraceGraph"
						}
					}
				},
				{
					"name": "Get Trace Summaries",
					"value": "Get Trace Summaries",
					"action": "Get Trace Summaries",
					"description": "<p>Retrieves IDs and annotations for traces available for a specified time frame using an optional filter. To get the full traces, pass the trace IDs to <code>BatchGetTraces</code>.</p> <p>A filter expression can target traced requests that hit specific service nodes or edges, have errors, or come from a known user. For example, the following filter expression targets traces that pass through <code>api.example.com</code>:</p> <p> <code>service(\"api.example.com\")</code> </p> <p>This filter expression finds traces that have an annotation named <code>account</code> with the value <code>12345</code>:</p> <p> <code>annotation.account = \"12345\"</code> </p> <p>For a full list of indexed fields and keywords that you can use in filter expressions, see <a href=\"https://docs.aws.amazon.com/xray/latest/devguide/xray-console-filters.html\">Using Filter Expressions</a> in the <i>Amazon Web Services X-Ray Developer Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/TraceSummaries"
						}
					}
				},
				{
					"name": "List Resource Policies",
					"value": "List Resource Policies",
					"action": "List Resource Policies",
					"description": "Returns the list of resource policies in the target Amazon Web Services account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ListResourcePolicies"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Returns a list of tags that are applied to the specified Amazon Web Services X-Ray group or sampling rule.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ListTagsForResource"
						}
					}
				},
				{
					"name": "Put Encryption Config",
					"value": "Put Encryption Config",
					"action": "Put Encryption Config",
					"description": "Updates the encryption configuration for X-Ray data.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/PutEncryptionConfig"
						}
					}
				},
				{
					"name": "Put Resource Policy",
					"value": "Put Resource Policy",
					"action": "Put Resource Policy",
					"description": " Sets the resource policy to grant one or more Amazon Web Services services and accounts permissions to access X-Ray. Each resource policy will be associated with a specific Amazon Web Services account. Each Amazon Web Services account can have a maximum of 5 resource policies, and each policy name must be unique within that account. The maximum size of each resource policy is 5KB. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/PutResourcePolicy"
						}
					}
				},
				{
					"name": "Put Telemetry Records",
					"value": "Put Telemetry Records",
					"action": "Put Telemetry Records",
					"description": "Used by the Amazon Web Services X-Ray daemon to upload telemetry.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/TelemetryRecords"
						}
					}
				},
				{
					"name": "Put Trace Segments",
					"value": "Put Trace Segments",
					"action": "Put Trace Segments",
					"description": "<p>Uploads segment documents to Amazon Web Services X-Ray. The <a href=\"https://docs.aws.amazon.com/xray/index.html\">X-Ray SDK</a> generates segment documents and sends them to the X-Ray daemon, which uploads them in batches. A segment document can be a completed segment, an in-progress segment, or an array of subsegments.</p> <p>Segments must include the following fields. For the full segment document schema, see <a href=\"https://docs.aws.amazon.com/xray/latest/devguide/xray-api-segmentdocuments.html\">Amazon Web Services X-Ray Segment Documents</a> in the <i>Amazon Web Services X-Ray Developer Guide</i>.</p> <p class=\"title\"> <b>Required segment document fields</b> </p> <ul> <li> <p> <code>name</code> - The name of the service that handled the request.</p> </li> <li> <p> <code>id</code> - A 64-bit identifier for the segment, unique among segments in the same trace, in 16 hexadecimal digits.</p> </li> <li> <p> <code>trace_id</code> - A unique identifier that connects all segments and subsegments originating from a single client request.</p> </li> <li> <p> <code>start_time</code> - Time the segment or subsegment was created, in floating point seconds in epoch time, accurate to milliseconds. For example, <code>1480615200.010</code> or <code>1.480615200010E9</code>.</p> </li> <li> <p> <code>end_time</code> - Time the segment or subsegment was closed. For example, <code>1480615200.090</code> or <code>1.480615200090E9</code>. Specify either an <code>end_time</code> or <code>in_progress</code>.</p> </li> <li> <p> <code>in_progress</code> - Set to <code>true</code> instead of specifying an <code>end_time</code> to record that a segment has been started, but is not complete. Send an in-progress segment when your application receives a request that will take a long time to serve, to trace that the request was received. When the response is sent, send the complete segment to overwrite the in-progress segment.</p> </li> </ul> <p>A <code>trace_id</code> consists of three numbers separated by hyphens. For example, 1-58406520-a006649127e371903a2de979. This includes:</p> <p class=\"title\"> <b>Trace ID Format</b> </p> <ul> <li> <p>The version number, for instance, <code>1</code>.</p> </li> <li> <p>The time of the original request, in Unix epoch time, in 8 hexadecimal digits. For example, 10:00AM December 2nd, 2016 PST in epoch time is <code>1480615200</code> seconds, or <code>58406520</code> in hexadecimal.</p> </li> <li> <p>A 96-bit identifier for the trace, globally unique, in 24 hexadecimal digits.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/TraceSegments"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Applies tags to an existing Amazon Web Services X-Ray group or sampling rule.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes tags from an Amazon Web Services X-Ray group or sampling rule. You cannot edit or delete system tags (those with an <code>aws:</code> prefix).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/UntagResource"
						}
					}
				},
				{
					"name": "Update Group",
					"value": "Update Group",
					"action": "Update Group",
					"description": "Updates a group resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/UpdateGroup"
						}
					}
				},
				{
					"name": "Update Sampling Rule",
					"value": "Update Sampling Rule",
					"action": "Update Sampling Rule",
					"description": "Modifies a sampling rule's configuration.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/UpdateSamplingRule"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /Traces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Traces"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Traces"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Trace Ids",
			"name": "TraceIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Specify the trace IDs of requests for which to retrieve segments.",
			"routing": {
				"send": {
					"property": "TraceIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Traces"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Pagination token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Traces"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Traces"
					]
				}
			}
		},
		{
			"displayName": "POST /CreateGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The case-sensitive name of the new group. Default is a reserved name and names must be unique.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "Filter Expression",
			"name": "FilterExpression",
			"type": "string",
			"default": "",
			"description": "The filter expression defining criteria by which to group traces.",
			"routing": {
				"send": {
					"property": "FilterExpression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "Insights Configuration",
			"name": "InsightsConfiguration",
			"type": "json",
			"default": "{\n  \"NotificationsEnabled\": {}\n}",
			"description": "The structure containing configurations related to insights.",
			"routing": {
				"send": {
					"property": "InsightsConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group. For more information about ways to use tags, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don't use <code>aws:</code> as a prefix for keys; it's reserved for Amazon Web Services use.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "POST /CreateSamplingRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sampling Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Sampling Rule",
			"name": "SamplingRule",
			"type": "json",
			"default": "{\n  \"RuleARN\": {},\n  \"ResourceARN\": {},\n  \"Priority\": {},\n  \"FixedRate\": {},\n  \"ReservoirSize\": {},\n  \"ServiceName\": {},\n  \"ServiceType\": {},\n  \"Host\": {},\n  \"HTTPMethod\": {},\n  \"URLPath\": {},\n  \"Version\": {},\n  \"Attributes\": {}\n}",
			"description": "A sampling rule that services use to decide whether to instrument a request. Rule fields can match properties of the service, or properties of a request. The service can ignore rules that don't match its properties.",
			"routing": {
				"send": {
					"property": "SamplingRule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sampling Rule"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>A map that contains one or more tag keys and tag values to attach to an X-Ray sampling rule. For more information about ways to use tags, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don't use <code>aws:</code> as a prefix for keys; it's reserved for Amazon Web Services use.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sampling Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Sampling Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /DeleteGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The case-sensitive name of the group.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"displayName": "Group ARN",
			"name": "GroupARN",
			"type": "string",
			"default": "",
			"description": "The ARN of the group that was generated on creation.",
			"routing": {
				"send": {
					"property": "GroupARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"displayName": "POST /DeleteResourcePolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Policy Name",
			"name": "PolicyName",
			"type": "string",
			"default": "",
			"description": "The name of the resource policy to delete.",
			"routing": {
				"send": {
					"property": "PolicyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Policy Revision ID",
			"name": "PolicyRevisionId",
			"type": "string",
			"default": "",
			"description": "Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ",
			"routing": {
				"send": {
					"property": "PolicyRevisionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /DeleteSamplingRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sampling Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule Name",
			"name": "RuleName",
			"type": "string",
			"default": "",
			"description": "The name of the sampling rule. Specify a rule by either name or ARN, but not both.",
			"routing": {
				"send": {
					"property": "RuleName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sampling Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule ARN",
			"name": "RuleARN",
			"type": "string",
			"default": "",
			"description": "The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.",
			"routing": {
				"send": {
					"property": "RuleARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sampling Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Sampling Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /EncryptionConfig",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Encryption Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Encryption Config"
					]
				}
			}
		},
		{
			"displayName": "POST /GetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group"
					]
				}
			}
		},
		{
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The case-sensitive name of the group.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group"
					]
				}
			}
		},
		{
			"displayName": "Group ARN",
			"name": "GroupARN",
			"type": "string",
			"default": "",
			"description": "The ARN of the group that was generated on creation.",
			"routing": {
				"send": {
					"property": "GroupARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group"
					]
				}
			}
		},
		{
			"displayName": "POST /Groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Pagination token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /Insight",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Insight ID",
			"name": "InsightId",
			"type": "string",
			"default": "",
			"description": "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
			"routing": {
				"send": {
					"property": "InsightId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight"
					]
				}
			}
		},
		{
			"displayName": "POST /InsightEvents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Events"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Events"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Events"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Insight ID",
			"name": "InsightId",
			"type": "string",
			"default": "",
			"description": "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
			"routing": {
				"send": {
					"property": "InsightId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Events"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "Used to retrieve at most the specified value of events.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Events"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Specify the pagination token returned by a previous request to retrieve the next page of events. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Events"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Events"
					]
				}
			}
		},
		{
			"displayName": "POST /InsightImpactGraph",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Impact Graph"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Insight ID",
			"name": "InsightId",
			"type": "string",
			"default": "",
			"description": "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
			"routing": {
				"send": {
					"property": "InsightId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Impact Graph"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "StartTime",
			"type": "string",
			"default": "",
			"description": "The estimated start time of the insight, in Unix time seconds. The StartTime is inclusive of the value provided and can't be more than 30 days old.",
			"routing": {
				"send": {
					"property": "StartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Impact Graph"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "EndTime",
			"type": "string",
			"default": "",
			"description": "The estimated end time of the insight, in Unix time seconds. The EndTime is exclusive of the value provided. The time range between the start time and end time can't be more than six hours. ",
			"routing": {
				"send": {
					"property": "EndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Impact Graph"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Specify the pagination token returned by a previous request to retrieve the next page of results. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Impact Graph"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Impact Graph"
					]
				}
			}
		},
		{
			"displayName": "POST /InsightSummaries",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Summaries"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Summaries"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Summaries"
					]
				}
			}
		},
		{
			"displayName": "States",
			"name": "States",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of insight states. ",
			"routing": {
				"send": {
					"property": "States",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Summaries"
					]
				}
			}
		},
		{
			"displayName": "Group ARN",
			"name": "GroupARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
			"routing": {
				"send": {
					"property": "GroupARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Summaries"
					]
				}
			}
		},
		{
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The name of the group. Required if the GroupARN isn't provided.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Summaries"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "StartTime",
			"type": "string",
			"default": "",
			"description": "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
			"routing": {
				"send": {
					"property": "StartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Summaries"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "EndTime",
			"type": "string",
			"default": "",
			"description": "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
			"routing": {
				"send": {
					"property": "EndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Summaries"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to display.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Summaries"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Pagination token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Summaries"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Insight Summaries"
					]
				}
			}
		},
		{
			"displayName": "POST /GetSamplingRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sampling Rules"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sampling Rules"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Pagination token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sampling Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sampling Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /SamplingStatisticSummaries",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sampling Statistic Summaries"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sampling Statistic Summaries"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Pagination token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sampling Statistic Summaries"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sampling Statistic Summaries"
					]
				}
			}
		},
		{
			"displayName": "POST /SamplingTargets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sampling Targets"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Sampling Statistics Documents",
			"name": "SamplingStatisticsDocuments",
			"type": "json",
			"default": "[\n  {\n    \"ClientID\": {},\n    \"Timestamp\": {},\n    \"RequestCount\": {},\n    \"SampledCount\": {},\n    \"BorrowCount\": {}\n  }\n]",
			"description": "Information about rules that the service is using to sample requests.",
			"routing": {
				"send": {
					"property": "SamplingStatisticsDocuments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sampling Targets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sampling Targets"
					]
				}
			}
		},
		{
			"displayName": "POST /ServiceGraph",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Graph"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Graph"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "StartTime",
			"type": "string",
			"default": "",
			"description": "The start of the time frame for which to generate a graph.",
			"routing": {
				"send": {
					"property": "StartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Graph"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "EndTime",
			"type": "string",
			"default": "",
			"description": "The end of the timeframe for which to generate a graph.",
			"routing": {
				"send": {
					"property": "EndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Graph"
					]
				}
			}
		},
		{
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The name of a group based on which you want to generate a graph.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Graph"
					]
				}
			}
		},
		{
			"displayName": "Group ARN",
			"name": "GroupARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of a group based on which you want to generate a graph.",
			"routing": {
				"send": {
					"property": "GroupARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Graph"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Pagination token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Graph"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Graph"
					]
				}
			}
		},
		{
			"displayName": "POST /TimeSeriesServiceStatistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Time Series Service Statistics"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Time Series Service Statistics"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "StartTime",
			"type": "string",
			"default": "",
			"description": "The start of the time frame for which to aggregate statistics.",
			"routing": {
				"send": {
					"property": "StartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Time Series Service Statistics"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "EndTime",
			"type": "string",
			"default": "",
			"description": "The end of the time frame for which to aggregate statistics.",
			"routing": {
				"send": {
					"property": "EndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Time Series Service Statistics"
					]
				}
			}
		},
		{
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The case-sensitive name of the group for which to pull statistics from.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Time Series Service Statistics"
					]
				}
			}
		},
		{
			"displayName": "Group ARN",
			"name": "GroupARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the group for which to pull statistics from.",
			"routing": {
				"send": {
					"property": "GroupARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Time Series Service Statistics"
					]
				}
			}
		},
		{
			"displayName": "Entity Selector Expression",
			"name": "EntitySelectorExpression",
			"type": "string",
			"default": "",
			"description": "A filter expression defining entities that will be aggregated for statistics. Supports ID, service, and edge functions. If no selector expression is specified, edge statistics are returned. ",
			"routing": {
				"send": {
					"property": "EntitySelectorExpression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Time Series Service Statistics"
					]
				}
			}
		},
		{
			"displayName": "Period",
			"name": "Period",
			"type": "number",
			"default": 0,
			"description": "Aggregation period in seconds.",
			"routing": {
				"send": {
					"property": "Period",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Time Series Service Statistics"
					]
				}
			}
		},
		{
			"displayName": "Forecast Statistics",
			"name": "ForecastStatistics",
			"type": "boolean",
			"default": true,
			"description": "The forecasted high and low fault count values. Forecast enabled requests require the EntitySelectorExpression ID be provided.",
			"routing": {
				"send": {
					"property": "ForecastStatistics",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Time Series Service Statistics"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Pagination token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Time Series Service Statistics"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Time Series Service Statistics"
					]
				}
			}
		},
		{
			"displayName": "POST /TraceGraph",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Graph"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Graph"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Trace Ids",
			"name": "TraceIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Trace IDs of requests for which to generate a service graph.",
			"routing": {
				"send": {
					"property": "TraceIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Graph"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Pagination token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Graph"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Graph"
					]
				}
			}
		},
		{
			"displayName": "POST /TraceSummaries",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Summaries"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Summaries"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "StartTime",
			"type": "string",
			"default": "",
			"description": "The start of the time frame for which to retrieve traces.",
			"routing": {
				"send": {
					"property": "StartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Summaries"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "EndTime",
			"type": "string",
			"default": "",
			"description": "The end of the time frame for which to retrieve traces.",
			"routing": {
				"send": {
					"property": "EndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Summaries"
					]
				}
			}
		},
		{
			"displayName": "Time Range Type",
			"name": "TimeRangeType",
			"type": "options",
			"default": "TraceId",
			"description": "A parameter to indicate whether to query trace summaries by TraceId or Event time.",
			"options": [
				{
					"name": "Trace ID",
					"value": "TraceId"
				},
				{
					"name": "Event",
					"value": "Event"
				}
			],
			"routing": {
				"send": {
					"property": "TimeRangeType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Summaries"
					]
				}
			}
		},
		{
			"displayName": "Sampling",
			"name": "Sampling",
			"type": "boolean",
			"default": true,
			"description": "Set to <code>true</code> to get summaries for only a subset of available traces.",
			"routing": {
				"send": {
					"property": "Sampling",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Summaries"
					]
				}
			}
		},
		{
			"displayName": "Sampling Strategy",
			"name": "SamplingStrategy",
			"type": "json",
			"default": "{\n  \"Value\": {}\n}",
			"description": "The name and value of a sampling rule to apply to a trace summary.",
			"routing": {
				"send": {
					"property": "SamplingStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Summaries"
					]
				}
			}
		},
		{
			"displayName": "Filter Expression",
			"name": "FilterExpression",
			"type": "string",
			"default": "",
			"description": "Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.",
			"routing": {
				"send": {
					"property": "FilterExpression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Summaries"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Specify the pagination token returned by a previous request to retrieve the next page of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Summaries"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Trace Summaries"
					]
				}
			}
		},
		{
			"displayName": "POST /ListResourcePolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Policies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Policies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Not currently supported.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Policies"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A pagination token. If multiple pages of results are returned, use the <code>NextToken</code> value returned with the current page of results as the value of this parameter to get the next page of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /PutEncryptionConfig",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Encryption Config"
					]
				}
			}
		},
		{
			"displayName": "Key ID",
			"name": "KeyId",
			"type": "string",
			"default": "",
			"description": "<p>An Amazon Web Services KMS key in one of the following formats:</p> <ul> <li> <p> <b>Alias</b> - The name of the key. For example, <code>alias/MyKey</code>.</p> </li> <li> <p> <b>Key ID</b> - The KMS key ID of the key. For example, <code>ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Amazon Web Services X-Ray does not support asymmetric KMS keys.</p> </li> <li> <p> <b>ARN</b> - The full Amazon Resource Name of the key ID or alias. For example, <code>arn:aws:kms:us-east-2:123456789012:key/ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Use this format to specify a key in a different account.</p> </li> </ul> <p>Omit this key if you set <code>Type</code> to <code>NONE</code>.</p>",
			"routing": {
				"send": {
					"property": "KeyId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Encryption Config"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "NONE",
			"description": "The type of encryption. Set to <code>KMS</code> to use your own key for encryption. Set to <code>NONE</code> for default encryption.",
			"options": [
				{
					"name": "NONE",
					"value": "NONE"
				},
				{
					"name": "KMS",
					"value": "KMS"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Encryption Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Encryption Config"
					]
				}
			}
		},
		{
			"displayName": "POST /PutResourcePolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Policy Name",
			"name": "PolicyName",
			"type": "string",
			"default": "",
			"description": "The name of the resource policy. Must be unique within a specific Amazon Web Services account.",
			"routing": {
				"send": {
					"property": "PolicyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Policy Document",
			"name": "PolicyDocument",
			"type": "string",
			"default": "",
			"description": "The resource policy document, which can be up to 5kb in size.",
			"routing": {
				"send": {
					"property": "PolicyDocument",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Policy Revision ID",
			"name": "PolicyRevisionId",
			"type": "string",
			"default": "",
			"description": "<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>",
			"routing": {
				"send": {
					"property": "PolicyRevisionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Bypass Policy Lockout Check",
			"name": "BypassPolicyLockoutCheck",
			"type": "boolean",
			"default": true,
			"description": "<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>",
			"routing": {
				"send": {
					"property": "BypassPolicyLockoutCheck",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Resource Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /TelemetryRecords",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Telemetry Records"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Telemetry Records",
			"name": "TelemetryRecords",
			"type": "json",
			"default": "[\n  {\n    \"SegmentsReceivedCount\": {},\n    \"SegmentsSentCount\": {},\n    \"SegmentsSpilloverCount\": {},\n    \"SegmentsRejectedCount\": {},\n    \"BackendConnectionErrors\": {}\n  }\n]",
			"description": "<p/>",
			"routing": {
				"send": {
					"property": "TelemetryRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Telemetry Records"
					]
				}
			}
		},
		{
			"displayName": "EC 2 Instance ID",
			"name": "EC2InstanceId",
			"type": "string",
			"default": "",
			"description": "<p/>",
			"routing": {
				"send": {
					"property": "EC2InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Telemetry Records"
					]
				}
			}
		},
		{
			"displayName": "Hostname",
			"name": "Hostname",
			"type": "string",
			"default": "",
			"description": "<p/>",
			"routing": {
				"send": {
					"property": "Hostname",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Telemetry Records"
					]
				}
			}
		},
		{
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "<p/>",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Telemetry Records"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Telemetry Records"
					]
				}
			}
		},
		{
			"displayName": "POST /TraceSegments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Trace Segments"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Trace Segment Documents",
			"name": "TraceSegmentDocuments",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A string containing a JSON document defining one or more segments or subsegments.",
			"routing": {
				"send": {
					"property": "TraceSegmentDocuments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Trace Segments"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Trace Segments"
					]
				}
			}
		},
		{
			"displayName": "POST /TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group or sampling rule. For more information about ways to use tags, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don't use <code>aws:</code> as a prefix for keys; it's reserved for Amazon Web Services use. You cannot edit or delete system tags.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /UpdateGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "Group Name",
			"name": "GroupName",
			"type": "string",
			"default": "",
			"description": "The case-sensitive name of the group.",
			"routing": {
				"send": {
					"property": "GroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "Group ARN",
			"name": "GroupARN",
			"type": "string",
			"default": "",
			"description": "The ARN that was generated upon creation.",
			"routing": {
				"send": {
					"property": "GroupARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "Filter Expression",
			"name": "FilterExpression",
			"type": "string",
			"default": "",
			"description": "The updated filter expression defining criteria by which to group traces.",
			"routing": {
				"send": {
					"property": "FilterExpression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "Insights Configuration",
			"name": "InsightsConfiguration",
			"type": "json",
			"default": "{\n  \"NotificationsEnabled\": {}\n}",
			"description": "The structure containing configurations related to insights.",
			"routing": {
				"send": {
					"property": "InsightsConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "POST /UpdateSamplingRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sampling Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Sampling Rule Update",
			"name": "SamplingRuleUpdate",
			"type": "json",
			"default": "{\n  \"RuleARN\": {},\n  \"ResourceARN\": {},\n  \"Priority\": {},\n  \"FixedRate\": {},\n  \"ReservoirSize\": {},\n  \"Host\": {},\n  \"ServiceName\": {},\n  \"ServiceType\": {},\n  \"HTTPMethod\": {},\n  \"URLPath\": {},\n  \"Attributes\": {}\n}",
			"description": "A document specifying changes to a sampling rule's configuration.",
			"routing": {
				"send": {
					"property": "SamplingRuleUpdate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sampling Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Sampling Rule"
					]
				}
			}
		},
];
