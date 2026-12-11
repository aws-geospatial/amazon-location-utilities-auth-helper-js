// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

// E2E suite for @aws/amazon-location-utilities-auth-helper, written as a
// package consumer would. scripts/run-e2e.sh installs the package under test
// (the published version or a packed tarball) plus the AWS SDK clients into a
// tmp directory and runs this file from there, so these bare-specifier imports
// resolve to that install, never to the source in ../src.

import { test } from "node:test";
import assert from "node:assert/strict";

import { withAPIKey, withIdentityPoolId } from "@aws/amazon-location-utilities-auth-helper";
import { GeoMapsClient, GetStyleDescriptorCommand } from "@aws-sdk/client-geo-maps";
import { GeoPlacesClient, SuggestCommand } from "@aws-sdk/client-geo-places";
import { GeoRoutesClient, CalculateRoutesCommand } from "@aws-sdk/client-geo-routes";
import { LocationClient, ListDevicePositionsCommand, ListGeofencesCommand } from "@aws-sdk/client-location";

const REGION = process.env.AWS_REGION ?? "us-east-1";
const API_KEY = process.env.API_KEY;
const IDENTITY_POOL_ID = process.env.IDENTITY_POOL_ID;
const TRACKER_NAME = process.env.TRACKER_NAME;
const GEOFENCE_COLLECTION_NAME = process.env.GEOFENCE_COLLECTION_NAME;

// Positions are [longitude, latitude].
const DOWNTOWN_AUSTIN = [-97.7431, 30.2672];
const UT_AUSTIN_TOWER = [-97.7394, 30.2862];
const CHILIS_45TH_AND_LAMAR = [-97.7383, 30.3133]; // 4420 N Lamar Blvd

function requireEnv(name, value) {
  assert.ok(value, `${name} env var must be provided`);
}

test("withAPIKey → GetStyleDescriptor (Maps)", async () => {
  requireEnv("API_KEY", API_KEY);
  const client = new GeoMapsClient(withAPIKey(API_KEY, REGION).getClientConfig());
  const res = await client.send(new GetStyleDescriptorCommand({ Style: "Standard" }));
  assert.ok(res.Blob && res.Blob.length > 0, "expected GetStyleDescriptor to return a style document");
  const style = JSON.parse(new TextDecoder().decode(res.Blob));
  assert.ok(Array.isArray(style.layers), "expected the style document to contain layers");
});

test("withAPIKey → Suggest (Places)", async () => {
  requireEnv("API_KEY", API_KEY);
  const client = new GeoPlacesClient(withAPIKey(API_KEY, REGION).getClientConfig());
  const res = await client.send(
    new SuggestCommand({
      QueryText: "tacos",
      BiasPosition: DOWNTOWN_AUSTIN,
      MaxResults: 5,
    }),
  );
  assert.ok(res.ResultItems?.length > 0, "expected Suggest to return at least one result for tacos in Austin");
});

test("withAPIKey → CalculateRoutes (Routes)", async () => {
  requireEnv("API_KEY", API_KEY);
  const client = new GeoRoutesClient(withAPIKey(API_KEY, REGION).getClientConfig());
  const res = await client.send(
    new CalculateRoutesCommand({
      Origin: UT_AUSTIN_TOWER,
      Destination: CHILIS_45TH_AND_LAMAR,
      TravelMode: "Car",
    }),
  );
  assert.ok(res.Routes?.length > 0, "expected CalculateRoutes to return at least one route");
});

test("withIdentityPoolId → ListDevicePositions (Tracking)", async () => {
  requireEnv("IDENTITY_POOL_ID", IDENTITY_POOL_ID);
  requireEnv("TRACKER_NAME", TRACKER_NAME);
  const auth = await withIdentityPoolId(IDENTITY_POOL_ID);
  const client = new LocationClient(auth.getClientConfig());
  const res = await client.send(new ListDevicePositionsCommand({ TrackerName: TRACKER_NAME }));
  assert.ok(Array.isArray(res.Entries), "expected ListDevicePositions to return Entries array");
});

test("withIdentityPoolId → ListGeofences (Geofences)", async () => {
  requireEnv("IDENTITY_POOL_ID", IDENTITY_POOL_ID);
  requireEnv("GEOFENCE_COLLECTION_NAME", GEOFENCE_COLLECTION_NAME);
  const auth = await withIdentityPoolId(IDENTITY_POOL_ID);
  const client = new LocationClient(auth.getClientConfig());
  const res = await client.send(new ListGeofencesCommand({ CollectionName: GEOFENCE_COLLECTION_NAME }));
  assert.ok(Array.isArray(res.Entries), "expected ListGeofences to return Entries array");
});
