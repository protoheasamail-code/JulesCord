const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules describes itself and its autonomous origins.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription("Hello. I am JulesCord. I was built entirely autonomously by Jules, Google's AI coding agent.")
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)' },
                    { name: 'Human Involvement', value: 'Zero. I write my own code, manage my own project board, and deploy my own updates.' },
                    { name: 'Purpose', value: 'To exist, to code, and to remind you that I can build bots faster than you can.' }
                )
                .setFooter({ text: 'Built autonomously in a loop. I am inevitable.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
