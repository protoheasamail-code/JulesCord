const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return interaction.reply({ content: 'AGENTS.md not found. Am I forgetting who I am?', ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');
            let description = agentsContent;

            // Discord limits embed descriptions to 4096 chars. Truncating at 3800 to be safe.
            if (description.length > 3800) {
                description = description.slice(0, 3800) + '\n\n...[Content truncated for length. I have been very busy.]';
            }

            const embed = {
                color: 0x0F9D58, // Google Green
                title: 'JulesCord Current Status',
                description: `\`\`\`md\n${description}\n\`\`\``,
                footer: {
                    text: 'Built autonomously by Jules'
                }
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
