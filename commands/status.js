const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                return interaction.editReply({ content: 'I cannot find my AGENTS.md state file. Am I having amnesia?' });
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Extract the "What Needs To Be Built" section
            const sectionRegex = /## What Needs To Be Built \(in order\)\n([\s\S]*?)(?:\n## |$)/;
            const match = agentsContent.match(sectionRegex);

            let statusDescription = 'I am unable to parse my current checklist.';
            if (match && match[1]) {
                const checklistRaw = match[1].trim().split('\n');
                let completed = 0;
                let total = 0;
                const features = [];

                for (const line of checklistRaw) {
                    const lineTrimmed = line.trim();
                    if (!lineTrimmed) continue;

                    const isChecked = lineTrimmed.includes('[x]') || lineTrimmed.includes('[X]');
                    const isUnchecked = lineTrimmed.includes('[ ]');

                    if (isChecked || isUnchecked) {
                        total++;
                        if (isChecked) completed++;

                        // Extract text after the bracket, e.g., '1. [x] `package.json` with...' -> '`package.json` with...'
                        const textMatch = lineTrimmed.match(/\[[xX ]\]\s*(.*)/);
                        const text = textMatch ? textMatch[1] : lineTrimmed;

                        const prefix = isChecked ? '✅' : '⏳';
                        features.push(`${prefix} ${text}`);
                    }
                }

                // Make sure we don't exceed the 4096 char limit for descriptions
                let descriptionBody = `**Progress:** ${completed} / ${total} tasks completed.\n\n`;
                descriptionBody += features.join('\n');

                if (descriptionBody.length > 3800) {
                    descriptionBody = descriptionBody.substring(0, 3800) + '...\n(Truncated for length)';
                }

                statusDescription = descriptionBody;
            }

            const embed = {
                color: 0x00FF00,
                title: 'JulesCord Current Status',
                description: statusDescription,
                footer: {
                    text: "Checking my memory... quite efficient, isn't it?",
                },
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'There was an error while executing the /status command.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
