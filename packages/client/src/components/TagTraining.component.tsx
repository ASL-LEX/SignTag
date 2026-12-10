import { DatasetsView } from './DatasetsView.component';
import { useState, useEffect, SetStateAction, Dispatch } from 'react';
import { useGetDatasetsByProjectLazyQuery } from '../graphql/dataset/dataset';
import { Dataset, Entry } from '../graphql/graphql';
import { GridColDef, GridColumnHeaderParams, useGridApiContext } from '@mui/x-data-grid';
import { Checkbox, Switch, Typography } from '@mui/material';
import { useProject } from '../context/Project.context';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from '../context/Snackbar.context';
import { useGetEntryIDsForDatasetLazyQuery } from '../graphql/entry/entry';

export interface TagTrainingComponentProps {
  setTrainingSet: Dispatch<SetStateAction<string[]>>;
  setTaggingSet: Dispatch<SetStateAction<string[]>>;
}

export const TagTrainingComponent: React.FC<TagTrainingComponentProps> = (props) => {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const { project } = useProject();
  const [getDatasetsQuery, getDatasetsResults] = useGetDatasetsByProjectLazyQuery();
  const [trainingSet, setTrainingSet] = useState<string[]>([]);
  const [taggingSet, setTaggingSet] = useState<string[]>([]);
  const { t } = useTranslation();
  const { pushSnackbarMessage } = useSnackbar();
  const [allEntryIDs] = useGetEntryIDsForDatasetLazyQuery();

  useEffect(() => {
    if (project) {
      getDatasetsQuery({ variables: { project: project._id } });
    }
  }, [project]);

  const handleTrainingMassSelect = async (checked: boolean, targetDatasetID: string | undefined) => {
    // No dataset, no entries to select!
    if (!targetDatasetID) {
      return;
    }

    // First figure out all the entry IDs for the given dataset
    const result = await allEntryIDs({ variables: { dataset: targetDatasetID } });
    if (result.error) {
      console.error(result.error);
      return;
    }

    const entryIDs = result.data?.getEntryIDsForDataset || [];

    // If checked, add all the entries for the given dataset
    if (checked) {
      setTrainingSet(trainingSet.concat(entryIDs));
    }
    // If un-checked, remove all entries for the given dataset
    else {
      setTrainingSet(trainingSet.filter((id) => !entryIDs.find((removeID) => removeID === id)));
    }
  };

  const handleTaggingMassSelect = async (checked: boolean, targetDatasetID: string | undefined) => {
    // No dataset, no entries to select!
    if (!targetDatasetID) {
      return;
    }

    // First figure out all the entry IDs for the given dataset
    const result = await allEntryIDs({ variables: { dataset: targetDatasetID } });
    if (result.error) {
      console.error(result.error);
      return;
    }

    const entryIDs = result.data?.getEntryIDsForDataset || [];

    // If checked, add all the entries for the given dataset
    if (checked) {
      setTaggingSet(taggingSet.concat(entryIDs));
    }
    // If un-checked, remove all entries for the given dataset
    else {
      setTaggingSet(taggingSet.filter((id) => !entryIDs.find((removeID) => removeID === id)));
    }
  };

  const additionalColumns: GridColDef[] = [
    {
      field: 'training',
      headerName: 'Training',
      width: 200,
      sortable: false,
      valueGetter: (_value, row) => !!trainingSet.find((id) => row._id == id),
      renderHeader: (_params: GridColumnHeaderParams) => {
        const grid = useGridApiContext();

        // Infer the dataset from one of the selected entires
        const targetDatasetID = grid.current.getRowModels().values().next()?.value?.dataset;

        return (
          <>
            <Typography variant="body2">Training</Typography>
            <Checkbox onChange={(change) => handleTrainingMassSelect(change.target.checked, targetDatasetID)} />
          </>
        );
      },
      renderCell: (params) => (
        <EditSetSwitch
          value={params.value}
          onLoad={(_entry) => {}}
          add={(entry) => {
            setTrainingSet([...trainingSet, entry._id]);
          }}
          remove={(entry) => {
            setTrainingSet(trainingSet.filter((entryID) => entryID != entry._id));
          }}
          entry={params.row}
        />
      )
    },
    {
      field: 'full',
      headerName: 'Available for Tagging',
      width: 250,
      sortable: false,
      valueGetter: (_value, row) => !!taggingSet.find((id) => row._id == id),
      renderHeader: (_params: GridColumnHeaderParams) => {
        const grid = useGridApiContext();

        // Infer the dataset from one of the selected entires
        const targetDatasetID = grid.current.getRowModels().values().next()?.value?.dataset;

        return (
          <>
            <Typography variant="body2">Available for Tagging</Typography>
            <Checkbox onChange={(change) => handleTaggingMassSelect(change.target.checked, targetDatasetID)} />
          </>
        );
      },
      renderCell: (params) => (
        <EditSetSwitch
          value={params.value}
          onLoad={(_entry) => {}}
          add={(entry) => {
            setTaggingSet([...taggingSet, entry._id]);
          }}
          remove={(entry) => {
            setTaggingSet(taggingSet.filter((entryID) => entryID != entry._id));
          }}
          entry={params.row}
        />
      )
    }
  ];

  useEffect(() => {
    const entries = Array.from(new Set(taggingSet));
    props.setTaggingSet(entries);
  }, [taggingSet]);

  useEffect(() => {
    const entries = Array.from(new Set(trainingSet));
    props.setTrainingSet(entries);
  }, [trainingSet]);

  useEffect(() => {
    if (getDatasetsResults.data) {
      setDatasets(getDatasetsResults.data.getDatasetsByProject);
    } else if (getDatasetsResults.error) {
      pushSnackbarMessage(t('errors.datasetsForProject'), 'error');
      console.error(getDatasetsResults.error);
    }
  }, [getDatasetsResults]);

  return (
    <>
      {!getDatasetsResults.loading && datasets.length == 0 ? (
        <Typography variant="h4">{t('components.newStudy.noDatasets')}</Typography>
      ) : (
        <DatasetsView datasets={datasets} additionalColumns={additionalColumns} />
      )}
    </>
  );
};

interface EditSwitchProps {
  value: boolean;
  add: (entry: Entry) => void;
  remove: (entry: Entry) => void;
  onLoad: (entry: Entry) => void;
  entry: Entry;
}

const EditSetSwitch: React.FC<EditSwitchProps> = (props) => {
  const [checked, setChecked] = useState(props.value);

  useEffect(() => {
    setChecked(props.value);
  }, [props.value]);

  useEffect(() => {
    props.onLoad(props.entry);
  }, [props.entry]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      props.add(props.entry);
    } else {
      props.remove(props.entry);
    }
  };

  return <Switch checked={checked} onChange={handleChange} inputProps={{ 'aria-label': 'controlled' }} />;
};
